import type { Locale } from "@/lib/constants";
import type { PlannerInput } from "@/lib/schemas";
import { partners } from "@/lib/partners";

type LocalizedPlanText = {
  updatedLabel: string;
  titles: {
    primary: string;
    backup: string;
    sim: string;
    checklist: string;
    transport: string;
  };
  tripLabels: Record<PlannerInput["tripLengthBucket"], string>;
  trustNote: string;
  originNotes: Record<PlannerInput["originCountry"], string>;
  partnerTitles: {
    esim: { title: string; description: string; cta: string };
    insurance: { title: string; description: string; cta: string };
    transport: { title: string; description: string; cta: string };
  };
};

const copy: Record<Locale, LocalizedPlanText> = {
  en: {
    updatedLabel: "Last verified",
    titles: {
      primary: "Best way to pay in Thailand",
      backup: "Backup payment method",
      sim: "Best SIM/eSIM for this trip",
      checklist: "Before-you-fly checklist",
      transport: "Airport arrival essentials",
    },
    tripLabels: {
      short: "3 to 5 days",
      mid: "6 to 10 days",
      long: "11 to 14 days",
    },
    trustNote:
      "Treat Thai QR as a merchant-by-merchant bonus, not your main plan. Build around card, cash, and connectivity.",
    originNotes: {
      China: "Do not assume mainland wallet QR will map cleanly to Thai merchant QR.",
      India: "Do not assume UPI acceptance will be broad enough for a whole Thailand trip.",
      "South Korea": "Do not assume every convenience merchant or food stop takes foreign cards.",
      "United Kingdom": "Do not assume contactless card acceptance means cards work everywhere you plan to eat or commute.",
      Germany: "Do not assume cash-light habits from Europe will transfer cleanly to small merchants in Thailand.",
      Other: "Plan for mixed acceptance and keep your first backup simple.",
    },
    partnerTitles: {
      esim: {
        title: "Compare tourist eSIM options",
        description: "Start with a Thailand eSIM before departure if your phone supports it.",
        cta: "View eSIM options",
      },
      insurance: {
        title: "Add travel insurance before departure",
        description: "Keep insurance as a separate step so your arrival plan stays clean.",
        cta: "Check travel cover",
      },
      transport: {
        title: "Book a first transfer if arrival friction matters",
        description: "Use a pre-booked transfer when you expect late arrival, family luggage, or app uncertainty.",
        cta: "See airport transfer options",
      },
    },
  },
  "zh-cn": {
    updatedLabel: "最近校验时间",
    titles: {
      primary: "在泰国最适合的支付方式",
      backup: "备用支付方案",
      sim: "适合这次行程的 SIM/eSIM",
      checklist: "出发前清单",
      transport: "机场到酒店建议",
    },
    tripLabels: {
      short: "3 到 5 天",
      mid: "6 到 10 天",
      long: "11 到 14 天",
    },
    trustNote: "把泰国本地二维码当成额外加分项，而不是主方案。最稳妥的是卡、现金和网络同时准备。",
    originNotes: {
      China: "不要默认中国常用钱包的二维码一定能直接用于泰国商户二维码。",
      India: "不要默认 UPI 在泰国的覆盖范围足以支撑完整行程。",
      "South Korea": "不要默认所有便利店、小摊和小餐馆都接受外国银行卡。",
      "United Kingdom": "不要默认支持感应支付就意味着你在所有场景都能刷卡。",
      Germany: "不要默认欧洲常见的少现金习惯能顺利覆盖泰国的小商户场景。",
      Other: "把计划做简单一些，主方案和备用方案都要能独立成立。",
    },
    partnerTitles: {
      esim: {
        title: "查看适合泰国的 eSIM",
        description: "如果手机支持，建议出发前先装好 eSIM。",
        cta: "查看 eSIM 方案",
      },
      insurance: {
        title: "出发前补上旅行保险",
        description: "把保险作为独立准备项，不要和支付计划混在一起。",
        cta: "查看旅行保险",
      },
      transport: {
        title: "如果担心落地麻烦，可先看机场接送",
        description: "晚到、带家人或大件行李时，预订接送通常更省心。",
        cta: "查看接送方案",
      },
    },
  },
};

const cashBands = {
  short: { withCard: "THB 1,500 to 3,000", noCard: "THB 3,000 to 4,500" },
  mid: { withCard: "THB 3,000 to 5,000", noCard: "THB 4,500 to 7,000" },
  long: { withCard: "THB 5,000 to 8,000", noCard: "THB 7,000 to 10,000" },
};

const buildPrimary = (locale: Locale, input: PlannerInput) => {
  if (input.hasInternationalCard === "yes") {
    const extra =
      input.budgetPreference === "budget"
        ? locale === "en"
          ? "Prioritize a Visa or Mastercard with low foreign transaction fees."
          : "优先使用外币手续费较低的 Visa 或 Mastercard。"
        : locale === "en"
          ? "Use your card first at hotels, malls, chain cafes, and larger restaurants."
          : "优先在酒店、商场、连锁咖啡店和大型餐厅刷卡。";

    return locale === "en"
      ? `${extra} Keep cash ready for small merchants, markets, and Thai QR-only counters.`
      : `${extra} 小商户、夜市和只收泰国二维码的场景，仍然要准备现金。`;
  }

  return locale === "en"
    ? "Plan around cash first. Exchange a small amount before departure or withdraw from a bank ATM after arrival, then use international cards only where acceptance is obvious."
    : "把现金作为主方案。出发前换少量泰铢，或落地后在银行 ATM 取现。酒店和大型商户再尝试刷国际卡。";
};

const buildBackup = (locale: Locale, input: PlannerInput) => {
  const band =
    input.hasInternationalCard === "yes"
      ? cashBands[input.tripLengthBucket].withCard
      : cashBands[input.tripLengthBucket].noCard;

  if (input.hasInternationalCard === "yes") {
    return locale === "en"
      ? `Carry ${band} in split cash and keep one extra card or separate cash source in another bag. That covers Thai QR-only merchants, offline terminals, and smaller food stops.`
      : `至少分开放 ${band} 现金，并把第二张卡或备用资金放在不同位置。这样遇到二维码不可用、终端离线或小店不收卡时，仍然能继续行程。`;
  }

  return locale === "en"
    ? `Split ${band} across your wallet and bag, and if possible travel with a second debit or credit card for hotel deposits and emergency spending.`
    : `把 ${band} 现金分开放好，并尽量带第二张借记卡或信用卡做酒店和紧急备用。`;
};

const buildSim = (locale: Locale, input: PlannerInput) => {
  const before = input.willingToBuyBeforeArrival === "yes";
  const demand = input.connectivityNeed;

  if (before && demand === "light") {
    return locale === "en"
      ? "Pick a light-data eSIM that covers maps, ride-hailing, messaging, and basic browsing before you land."
      : "选择轻量级 eSIM：适合导航、打车、聊天和基础地图，不用落地再排队买卡。";
  }

  if (before && demand === "mixed") {
    return locale === "en"
      ? "Use a mid-data eSIM that comfortably handles navigation, ride-hailing, social apps, and trip coordination."
      : "选择中等流量 eSIM：既能支持导航和打车，也够你正常看视频、分享照片和处理行程。";
  }

  if (before && demand === "heavy") {
    return locale === "en"
      ? "Choose a heavy-data or unlimited-style tourist eSIM if you expect hotspot use, frequent calls, or long mobile work sessions."
      : "选择大流量或不限量旅游 eSIM，适合频繁热点共享、视频通话和全天移动办公。";
  }

  if (!before && demand === "heavy") {
    return locale === "en"
      ? "Buy a tourist SIM on arrival if you prefer to decide in Thailand. Heavy-data users should choose an airport kiosk or official carrier shop first."
      : "落地后直接买机场旅游 SIM，比临时蹭网更稳。高流量用户优先选择机场柜台或官方门店。";
  }

  return locale === "en"
    ? "If you do not want to buy before arrival, get a tourist SIM at the airport. The key prep step is checking that your phone is unlocked and eSIM or SIM compatible."
    : "如果你不想提前买，落地后在机场买旅游 SIM 就够了。关键是先确认手机解锁、支持 eSIM 或实体卡。";
};

const buildChecklist = (locale: Locale, input: PlannerInput) => {
  const list =
    locale === "en"
      ? [
          "Enable international card usage and travel alerts before departure.",
          "Download maps, ride-hailing, and translation apps, then save your hotel address in English.",
          "Prepare your first THB cash buffer so your first meal and first ride do not depend on QR.",
          "Confirm that your phone is unlocked and supports eSIM or local tourist SIM options.",
        ]
      : [
          "确认银行卡已开通境外消费，并准备一张可做酒店押金的国际卡。",
          "提前下载地图、打车和翻译应用，并保存酒店英文地址。",
          "准备第一笔泰铢现金，不要把第一餐和第一段路完全押在二维码上。",
          "确认手机已解锁，并检查是否支持 eSIM 或实体旅游 SIM。",
        ];

  if (input.willingToBuyBeforeArrival === "yes") {
    list.push(
      locale === "en"
        ? "If you want the lowest-friction arrival, install your eSIM before takeoff."
        : "如果想减少落地摩擦，请在起飞前先装好 eSIM。"
    );
  }

  list.push(copy[locale].originNotes[input.originCountry]);
  return list;
};

const buildTransport = (locale: Locale, input: PlannerInput) => {
  if (input.budgetPreference === "budget") {
    return locale === "en"
      ? "If your hotel sits near rail, use Airport Rail Link first. Switch to the official taxi queue when luggage, timing, or late-night arrival makes rail awkward."
      : "如果目的地靠近轨道交通，优先考虑 Airport Rail Link。若带行李多或落地太晚，再改用官方出租车。";
  }

  if (input.budgetPreference === "convenience") {
    return locale === "en"
      ? "If convenience matters most, line up one pre-booked transfer or ride-hailing option and keep the official taxi queue as your fallback."
      : "如果你最重视落地顺畅，可以提前看机场接送或叫车应用，并把官方出租车作为最后备选。";
  }

  return locale === "en"
    ? "Default to two arrival options: one ride-hailing or transfer plan plus either official taxi or rail as a backup."
    : "默认准备两种方式：一个打车或接送方案，加上官方出租车或轨道交通作为备用。";
};

export const buildPlannerSummary = (locale: Locale, input: PlannerInput) => {
  const label = copy[locale].tripLabels[input.tripLengthBucket];
  return locale === "en"
    ? `${input.originCountry} traveler · ${label} · ${input.hasInternationalCard === "yes" ? "has card" : "cash-led"}`
    : `${input.originCountry} 旅客 · ${label} · ${input.hasInternationalCard === "yes" ? "有国际卡" : "以现金为主"}`;
};

export const buildPlan = (locale: Locale, input: PlannerInput) => {
  const localized = copy[locale];
  return {
    lastVerifiedAt: locale === "en" ? "April 11, 2026" : "2026年4月11日",
    updatedLabel: localized.updatedLabel,
    titles: localized.titles,
    trustNote: localized.trustNote,
    contextLabel: localized.tripLabels[input.tripLengthBucket],
    primaryPaymentMethod: buildPrimary(locale, input),
    backupPaymentMethod: buildBackup(locale, input),
    simRecommendation: buildSim(locale, input),
    checklist: buildChecklist(locale, input),
    transportRecommendation: buildTransport(locale, input),
    partnerCtas: [
      {
        ...partners["airalo-thailand-esim"],
        ...localized.partnerTitles.esim,
      },
      {
        ...partners["worldnomads-cover"],
        ...localized.partnerTitles.insurance,
      },
      {
        ...partners["bangkok-airport-transfer"],
        ...localized.partnerTitles.transport,
      },
    ],
  };
};
