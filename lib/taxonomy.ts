// Shared vocabulary for the directory, from Karla's women's health influencer taxonomy.

export const LANES = {
  P2P: "Physician to physician",
  P2Pt: "Physician to patient",
  Pt2Pt: "Patient to patient",
  LNP: "Licensed non-physician professional",
  DC: "Chiropractor",
  WF: "Wellness and fitness",
} as const;
export type Lane = keyof typeof LANES;

export const SPECIALTIES = [
  "General OB/GYN",
  "Reproductive endocrinology and infertility (REI)",
  "Maternal-fetal medicine (MFM)",
  "Gynecologic oncology",
  "Urogynecology / FPMRS",
  "Minimally invasive gynecologic surgery (MIGS)",
  "Pediatric and adolescent gynecology (PAG)",
  "Menopause medicine (MSCP)",
  "Family / internal medicine (women's health)",
  "Endocrinology",
  "Interventional radiology",
  "Hematology",
  "Reproductive / perinatal psychiatry",
  "Breast surgery / breast oncology",
  "Cardiology (women's heart health)",
  "Sexual medicine",
] as const;

export const TOPIC_GROUPS: Record<string, string[]> = {
  "Puberty and adolescence": [
    "Menarche and normal puberty",
    "Precocious or delayed puberty",
    "Adolescent heavy bleeding / bleeding disorders",
    "Dysmenorrhea",
    "Teen contraception, HPV vaccination",
  ],
  "Reproductive years": [
    "Abnormal uterine bleeding / heavy menstrual bleeding",
    "Uterine fibroids",
    "Adenomyosis",
    "Endometriosis",
    "Asherman's syndrome",
    "PCOS",
    "Chronic pelvic pain",
    "PMS / PMDD",
    "Contraception",
    "Vulvovaginal health and STIs",
  ],
  "Fertility and conception": ["Infertility and IVF", "Recurrent pregnancy loss", "Fertility preservation / egg freezing"],
  "Pregnancy and postpartum": [
    "High-risk pregnancy",
    "Pregnancy loss",
    "Perinatal mental health / postpartum depression",
    "Breastfeeding",
    "Postpartum pelvic floor recovery",
  ],
  "Perimenopause and menopause": [
    "Vasomotor symptoms",
    "Menopausal hormone therapy and nonhormonal options",
    "Genitourinary syndrome of menopause (GSM)",
    "Sleep, mood and cognition",
    "Premature ovarian insufficiency / early or surgical menopause",
  ],
  "Post-menopause and healthy aging": [
    "Bone health / osteoporosis",
    "Cardiovascular health",
    "Pelvic organ prolapse and incontinence",
    "Sexual health",
    "Postmenopausal bleeding",
  ],
  "Cross-cutting": [
    "Gynecologic cancers",
    "Breast health",
    "Women's mental health",
    "Health equity / underserved populations",
    "Women's health innovation and entrepreneurship",
  ],
};

export const ROLES = ["talks", "panels", "boards", "advising", "podcast", "clinical review", "content collaboration"] as const;

/**
 * How Karla knows someone. Only Karla sets "recommended" or "known".
 * Anyone approved through Join the Directory starts as "member".
 */
export const ENDORSEMENTS = {
  recommended: { label: "Fairy Gyn Mother Recommended", short: "Recommended", rankBoost: 6 },
  known: { label: "Known personally by Dr. Loken", short: "Known personally", rankBoost: 3 },
  member: { label: "Directory member", short: "Member", rankBoost: 0 },
} as const;
export type Endorsement = keyof typeof ENDORSEMENTS;
