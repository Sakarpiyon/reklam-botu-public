"use server";

import { ClientStatus, Platform } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const platforms = [Platform.GOOGLE_ADS, Platform.META_ADS, Platform.LINKEDIN_ADS] as const;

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

function slugify(input: string) {
  return input
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function uniqueSlug(name: string) {
  const base = slugify(name) || "musteri";
  let slug = base;
  let index = 2;

  while (await prisma.client.findUnique({ where: { slug } })) {
    slug = `${base}-${index}`;
    index += 1;
  }

  return slug;
}

function clientData(formData: FormData) {
  return {
    name: String(formData.get("name") || "").trim(),
    sector: value(formData, "sector"),
    salesModel: value(formData, "salesModel"),
    website: value(formData, "website"),
    products: value(formData, "products"),
    targetAudience: value(formData, "targetAudience"),
    targetLocation: value(formData, "targetLocation"),
    adGoal: value(formData, "adGoal"),
    dailyBudget: money(formData, "dailyBudget"),
    monthlyBudget: money(formData, "monthlyBudget"),
    campaignDuration: value(formData, "campaignDuration"),
    landingPage: value(formData, "landingPage"),
    instagram: value(formData, "instagram"),
    linkedin: value(formData, "linkedin"),
    bannedPhrases: value(formData, "bannedPhrases"),
    notes: value(formData, "notes")
  };
}

export async function createClientAction(formData: FormData) {
  await requireUser();
  const data = clientData(formData);

  if (!data.name) {
    throw new Error("Firma adı zorunludur.");
  }

  const slug = await uniqueSlug(data.name);
  const client = await prisma.client.create({
    data: {
      ...data,
      slug,
      platforms: {
        create: platforms.map((platform) => ({
          platform,
          isActive: formData.get(`platform_${platform}`) === "on",
          accountName: value(formData, `platformAccountName_${platform}`),
          accountId: value(formData, `platformAccountId_${platform}`),
          accountEmail: value(formData, `platformAccountEmail_${platform}`),
          dailyBudget: money(formData, `platformDailyBudget_${platform}`),
          monthlyBudget: money(formData, `platformMonthlyBudget_${platform}`),
          campaignGoal: value(formData, `platformCampaignGoal_${platform}`),
          landingPage: value(formData, `platformLandingPage_${platform}`),
          targetLocations: value(formData, `platformTargetLocations_${platform}`),
          targetAudience: value(formData, `platformTargetAudience_${platform}`),
          conversionAction: value(formData, `platformConversionAction_${platform}`),
          bidStrategy: value(formData, `platformBidStrategy_${platform}`),
          keywordThemes: value(formData, `platformKeywordThemes_${platform}`),
          negativeKeywords: value(formData, `platformNegativeKeywords_${platform}`),
          sellingPoints: value(formData, `platformSellingPoints_${platform}`),
          notes: value(formData, `platformNotes_${platform}`)
        }))
      }
    }
  });

  revalidatePath("/clients");
  redirect(`/clients/${client.slug}`);
}

export async function updateClientAction(clientId: string, formData: FormData) {
  await requireUser();
  const data = clientData(formData);

  if (!data.name) {
    throw new Error("Firma adı zorunludur.");
  }

  const client = await prisma.client.update({
    where: { id: clientId },
    data
  });

  for (const platform of platforms) {
    await prisma.clientPlatform.upsert({
      where: { clientId_platform: { clientId, platform } },
      update: {
        isActive: formData.get(`platform_${platform}`) === "on",
        accountName: value(formData, `platformAccountName_${platform}`),
        accountId: value(formData, `platformAccountId_${platform}`),
        accountEmail: value(formData, `platformAccountEmail_${platform}`),
        dailyBudget: money(formData, `platformDailyBudget_${platform}`),
        monthlyBudget: money(formData, `platformMonthlyBudget_${platform}`),
        campaignGoal: value(formData, `platformCampaignGoal_${platform}`),
        landingPage: value(formData, `platformLandingPage_${platform}`),
        targetLocations: value(formData, `platformTargetLocations_${platform}`),
        targetAudience: value(formData, `platformTargetAudience_${platform}`),
        conversionAction: value(formData, `platformConversionAction_${platform}`),
        bidStrategy: value(formData, `platformBidStrategy_${platform}`),
        keywordThemes: value(formData, `platformKeywordThemes_${platform}`),
        negativeKeywords: value(formData, `platformNegativeKeywords_${platform}`),
        sellingPoints: value(formData, `platformSellingPoints_${platform}`),
        notes: value(formData, `platformNotes_${platform}`)
      },
      create: {
        clientId,
        platform,
        isActive: formData.get(`platform_${platform}`) === "on",
        accountName: value(formData, `platformAccountName_${platform}`),
        accountId: value(formData, `platformAccountId_${platform}`),
        accountEmail: value(formData, `platformAccountEmail_${platform}`),
        dailyBudget: money(formData, `platformDailyBudget_${platform}`),
        monthlyBudget: money(formData, `platformMonthlyBudget_${platform}`),
        campaignGoal: value(formData, `platformCampaignGoal_${platform}`),
        landingPage: value(formData, `platformLandingPage_${platform}`),
        targetLocations: value(formData, `platformTargetLocations_${platform}`),
        targetAudience: value(formData, `platformTargetAudience_${platform}`),
        conversionAction: value(formData, `platformConversionAction_${platform}`),
        bidStrategy: value(formData, `platformBidStrategy_${platform}`),
        keywordThemes: value(formData, `platformKeywordThemes_${platform}`),
        negativeKeywords: value(formData, `platformNegativeKeywords_${platform}`),
        sellingPoints: value(formData, `platformSellingPoints_${platform}`),
        notes: value(formData, `platformNotes_${platform}`)
      }
    });
  }

  revalidatePath("/");
  revalidatePath("/clients");
  revalidatePath(`/clients/${client.slug}`);
  redirect(`/clients/${client.slug}?saved=profile`);
}

export async function setClientStatusAction(clientId: string, status: ClientStatus) {
  await requireUser();
  const client = await prisma.client.update({
    where: { id: clientId },
    data: { status }
  });

  revalidatePath("/");
  revalidatePath("/clients");
  revalidatePath(`/clients/${client.slug}`);
  redirect(`/clients/${client.slug}?saved=status`);
}
