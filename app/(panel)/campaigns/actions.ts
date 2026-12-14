"use server";

import { CampaignStatus, Platform } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { buildPlatformDraftInstruction } from "@/lib/campaign-draft-instruction";
import { prisma } from "@/lib/prisma";

function value(formData: FormData, key: string) {
  const raw = String(formData.get(key) || "").trim();
  return raw.length ? raw : null;
}

function money(formData: FormData, key: string) {
  const raw = value(formData, key);
  if (!raw) return null;
  const normalized = raw.replace(/\./g, "").replace(",", ".");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? Math.round(parsed) : null;
}

function enumValue<T extends string>(raw: FormDataEntryValue | null, allowed: readonly T[], fallback: T) {
  const value = String(raw || "");
  return allowed.includes(value as T) ? (value as T) : fallback;
}

export async function createCampaignAction(formData: FormData) {
  await requireUser();
  const clientId = String(formData.get("clientId") || "");
  const name = String(formData.get("name") || "").trim();

  if (!clientId || !name) {
    throw new Error("Müşteri ve kampanya adı zorunludur.");
  }

  const campaign = await prisma.campaign.create({
    data: {
      clientId,
      name,
      platform: enumValue(formData.get("platform"), Object.values(Platform), Platform.GOOGLE_ADS),
      status: enumValue(formData.get("status"), Object.values(CampaignStatus), CampaignStatus.DRAFT),
      objective: value(formData, "objective"),
      budget: money(formData, "budget"),
      duration: value(formData, "duration"),
      location: value(formData, "location"),
      targetAudience: value(formData, "targetAudience"),
      landingPage: value(formData, "landingPage"),
      summary: value(formData, "summary")
    }
  });

  revalidatePath("/");
  revalidatePath("/campaigns");
  redirect(`/campaigns/${campaign.id}`);
}

export async function updateCampaignAction(campaignId: string, formData: FormData) {
  await requireUser();
  const name = String(formData.get("name") || "").trim();

  if (!name) {
    throw new Error("Kampanya adı zorunludur.");
  }

  await prisma.campaign.update({
    where: { id: campaignId },
    data: {
      name,
      platform: enumValue(formData.get("platform"), Object.values(Platform), Platform.GOOGLE_ADS),
      status: enumValue(formData.get("status"), Object.values(CampaignStatus), CampaignStatus.DRAFT),
      objective: value(formData, "objective"),
      budget: money(formData, "budget"),
      duration: value(formData, "duration"),
      location: value(formData, "location"),
      targetAudience: value(formData, "targetAudience"),
      landingPage: value(formData, "landingPage"),
      summary: value(formData, "summary")
    }
  });

  revalidatePath("/");
  revalidatePath("/campaigns");
  revalidatePath(`/campaigns/${campaignId}`);
}

export async function createPlatformDraftInstructionAction(campaignId: string) {
  await requireUser();
  const campaign = await prisma.campaign.findUnique({
    where: { id: campaignId },
    include: { client: { include: { platforms: true } } }
  });

  if (!campaign) {
    throw new Error("Kampanya bulunamadı.");
  }

  await prisma.campaignOutput.create({
    data: {
      campaignId,
      title: "Codex platform taslak görevi",
      content: buildPlatformDraftInstruction(campaign)
    }
  });

  revalidatePath(`/campaigns/${campaignId}`);
}
