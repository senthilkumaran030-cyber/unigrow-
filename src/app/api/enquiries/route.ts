import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectLocation: string;
  message: string;
  enquiryType?: "quote" | "product" | "bulk" | "general";
}

interface StoredEnquiry extends EnquiryPayload {
  id: string;
  submittedAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

function sanitizeText(value: unknown, maxLen = 1000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 30);
    const serviceRequired = sanitizeText(body.serviceRequired, 160);
    const projectLocation = sanitizeText(body.projectLocation, 160);
    const message = sanitizeText(body.message, 2500);
    const rawType = sanitizeText(body.enquiryType, 20);
    const enquiryType: EnquiryPayload["enquiryType"] =
      rawType === "product" || rawType === "bulk" || rawType === "general"
        ? rawType
        : "quote";

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please provide a valid email address.";
    }
    if (!PHONE_REGEX.test(phone)) {
      fieldErrors.phone = "Please provide a valid phone or WhatsApp number.";
    }
    if (!serviceRequired) {
      fieldErrors.serviceRequired = "Please select a service or product category.";
    }
    if (projectLocation.length < 2) {
      fieldErrors.projectLocation = "Please enter your city or project location.";
    }
    if (message.length < 10) {
      fieldErrors.message = "Please include a brief description of your requirement (at least 10 characters).";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `UG-${Date.now().toString(36).toUpperCase()}`;
    const record: StoredEnquiry = {
      id: referenceId,
      fullName,
      email,
      phone,
      serviceRequired,
      projectLocation,
      message,
      enquiryType,
      submittedAt: new Date().toISOString(),
    };

    try {
      const storeDir = path.join(process.cwd(), "data");
      const storeFile = path.join(storeDir, "enquiries-submissions.json");
      await mkdir(storeDir, { recursive: true });
      let existing: StoredEnquiry[] = [];
      try {
        const raw = await readFile(storeFile, "utf8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed as StoredEnquiry[];
        }
      } catch {
        existing = [];
      }
      existing.push(record);
      await writeFile(storeFile, JSON.stringify(existing, null, 2), "utf8");
    } catch {
      // Graceful fallback if filesystem is read-only in a serverless environment
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          "Thank you for contacting UNIGROW Garden Shop & Landscapes. Our team has received your enquiry and will respond shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your request. Please check your input or contact +91 7904883484 directly.",
      },
      { status: 400 }
    );
  }
}
