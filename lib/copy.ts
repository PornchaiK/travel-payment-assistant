import type { Locale } from "@/lib/constants";

type NavItem = { href: string; label: string };

type LocaleCopy = {
  siteTitle: string;
  siteDescription: string;
  brandEyebrow: string;
  brandName: string;
  nav: {
    guides: readonly NavItem[];
    planner: NavItem;
  };
  switchLabel: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    meta: string[];
  };
  promise: {
    eyebrow: string;
    title: string;
    lead: string;
    items: ReadonlyArray<{ title: string; body: string }>;
  };
  guides: {
    eyebrow: string;
    title: string;
    cards: ReadonlyArray<{ href: string; label: string; title: string; body: string }>;
  };
  revenue: {
    eyebrow: string;
    title: string;
    lead: string;
    bullets: readonly string[];
  };
  waitlist: {
    eyebrow: string;
    title: string;
    lead: string;
    namePlaceholder: string;
    contactPlaceholder: string;
    submit: string;
    channelOptions: ReadonlyArray<{ value: string; label: string }>;
    interestOptions: ReadonlyArray<{ value: string; label: string }>;
    success: string;
    error: string;
  };
  footer: {
    title: string;
    body: string;
    cta: string;
  };
  planner: {
    heroEyebrow: string;
    title: string;
    lead: string;
    statusReady: string;
    statusGenerated: string;
    statusError: string;
    reset: string;
    submit: string;
    fields: {
      originCountry: string;
      tripLength: string;
      hasInternationalCard: string;
      budgetPreference: string;
      connectivityNeed: string;
      buyBeforeArrival: string;
      contactName: string;
      contactChannelType: string;
      contactChannelValue: string;
      selectedInterest: string;
    };
    optionCopy: Record<string, { title: string; body: string }[]>;
    leadTitle: string;
    leadBody: string;
    leadSubmit: string;
    leadSuccess: string;
    leadFailure: string;
    resultLabels: {
      planFor: string;
      trustNote: string;
      partnerActions: string;
    };
  };
};

const sharedNav = {
  en: {
    guides: [
      { href: "/thailand/how-to-pay", label: "How to pay" },
      { href: "/thailand/best-esim", label: "Best eSIM" },
      { href: "/thailand/airport-arrival", label: "Airport arrival" },
    ],
    planner: { href: "/thailand/plan", label: "Planner" },
  },
  "zh-cn": {
    guides: [
      { href: "/thailand/how-to-pay", label: "支付方式" },
      { href: "/thailand/best-esim", label: "eSIM 指南" },
      { href: "/thailand/airport-arrival", label: "机场落地" },
    ],
    planner: { href: "/thailand/plan", label: "个性化计划" },
  },
} as const;

export const localeCopy: Record<Locale, LocaleCopy> = {
  en: {
    siteTitle: "Thailand Arrival Readiness Assistant",
    siteDescription:
      "Get your Thailand arrival plan before you land. Learn how to pay, which eSIM to buy, and what fallback options to prepare.",
    brandEyebrow: "Thailand-only v1",
    brandName: "Arrival Readiness Assistant",
    nav: sharedNav.en,
    switchLabel: "简体中文",
    hero: {
      eyebrow: "Get ready for Thailand before you land",
      title: "Build a calmer arrival plan before the plane door opens.",
      lead:
        "Know how to pay, what SIM or eSIM to use, and what fallback to keep ready when Thai QR, cards, or app plans do not line up the way you expected.",
      primaryCta: "Get my Thailand arrival plan",
      secondaryCta: "Read the payment guide",
      meta: ["Built for independent travelers", "Thailand only in v1", "English and Simplified Chinese"],
    },
    promise: {
      eyebrow: "Core promise",
      title: "One destination. One planning job. No super-app sprawl.",
      lead:
        "This product is not a wallet, not a booking engine, and not a payment rail. It is a decision layer that helps tourists avoid first-week friction in Thailand.",
      items: [
        {
          title: "Payment readiness",
          body: "Know where foreign cards work well, where cash still matters, and why Thai QR should not be your only plan.",
        },
        {
          title: "Connectivity readiness",
          body: "Pick a clean SIM or eSIM path based on trip length, data needs, and whether you want to buy before takeoff.",
        },
        {
          title: "Arrival fallback",
          body: "Keep your first transport and first spending moments simple, even if apps or cards fail on the spot.",
        },
      ],
    },
    guides: {
      eyebrow: "Guide-first structure",
      title: "Start with evergreen guides. Finish with a personal plan.",
      cards: [
        {
          href: "/thailand/how-to-pay",
          label: "Guide 01",
          title: "How to pay in Thailand",
          body: "Where cards work, where cash matters, and where Thai QR can still create gaps for tourists.",
        },
        {
          href: "/thailand/best-esim",
          label: "Guide 02",
          title: "Best eSIM for Thailand",
          body: "How to choose between buying before departure and sorting it out after arrival.",
        },
        {
          href: "/thailand/airport-arrival",
          label: "Guide 03",
          title: "Airport arrival essentials",
          body: "Keep one low-friction plan from the airport to your hotel without turning the site into a booking portal.",
        },
      ],
    },
    revenue: {
      eyebrow: "Partner-ready from day one",
      title: "Revenue comes from distribution, not from holding money.",
      lead:
        "The first version is designed to support eSIM, insurance, and airport transfer affiliate links without pretending to sell those services directly.",
      bullets: [
        "Core monetization: tourist SIM and eSIM discovery",
        "Secondary monetization: travel insurance offers",
        "Tertiary monetization: airport transfer or first-hour transport",
        "Analytics: page view, planner completion, outbound click, and lead capture",
      ],
    },
    waitlist: {
      eyebrow: "Waitlist",
      title: "Keep the planner close before your trip.",
      lead: "Leave your details so we can follow up with the most relevant Thailand setup for you.",
      namePlaceholder: "Your name",
      contactPlaceholder: "Email, WhatsApp, LINE, or phone",
      submit: "Send my interest",
      channelOptions: [
        { value: "email", label: "Email" },
        { value: "whatsapp", label: "WhatsApp" },
        { value: "line", label: "LINE" },
        { value: "phone", label: "Phone" },
      ],
      interestOptions: [
        { value: "general", label: "General arrival help" },
        { value: "esim", label: "SIM / eSIM" },
        { value: "insurance", label: "Travel insurance" },
        { value: "transport", label: "Airport transfer" },
      ],
      success: "Thanks. Your interest has been received.",
      error: "Please complete your name and one contact channel.",
    },
    footer: {
      title: "Thailand Arrival Readiness Assistant",
      body: "Guide-first, language-first, and built to reduce arrival friction without becoming a payment app.",
      cta: "Open planner",
    },
    planner: {
      heroEyebrow: "Thailand arrival planner",
      title: "Get my Thailand arrival plan",
      lead: "Answer a few quick questions and get a practical setup for payments, connectivity, and first-hour fallback.",
      statusReady: "Your plan will appear here once you finish the quick flow.",
      statusGenerated: "Recommendation generated.",
      statusError: "Pick an option for every field so the plan can stay specific.",
      reset: "Reset",
      submit: "Build my plan",
      fields: {
        originCountry: "Where are you coming from?",
        tripLength: "Trip length",
        hasInternationalCard: "Do you already have an international card you trust?",
        budgetPreference: "What matters most?",
        connectivityNeed: "How much mobile data will you need?",
        buyBeforeArrival: "Would you buy connectivity before arrival?",
        contactName: "Your name",
        contactChannelType: "Best contact channel",
        contactChannelValue: "Contact detail",
        selectedInterest: "What should we follow up on?",
      },
      optionCopy: {
        tripLengthBucket: [
          { title: "3 to 5 days", body: "Fast city break or first Thailand stop" },
          { title: "6 to 10 days", body: "Typical holiday with mixed payment moments" },
          { title: "11 to 14 days", body: "Longer stay with more transport and backup needs" },
        ],
        hasInternationalCard: [
          { title: "Yes", body: "I already travel with at least one international card" },
          { title: "No", body: "I expect cash to do most of the work" },
        ],
        budgetPreference: [
          { title: "Keep costs down", body: "Lower fees and lower-friction budget choices" },
          { title: "Balance it", body: "Reasonable cost with low avoidable stress" },
          { title: "Stay smooth", body: "I care most about arrival comfort and speed" },
        ],
        connectivityNeed: [
          { title: "Light", body: "Maps, chat, ride-hailing, basic browsing" },
          { title: "Mixed", body: "Typical travel plus social apps and regular uploads" },
          { title: "Heavy", body: "Hotspot, video calls, or frequent work use" },
        ],
        willingToBuyBeforeArrival: [
          { title: "Yes", body: "I want connectivity ready before landing" },
          { title: "No", body: "I prefer to decide after I land" },
        ],
      },
      leadTitle: "Save this direction and let us follow up with the right partner path.",
      leadBody: "Share your name plus one contact channel so your recommendation can turn into a real next step.",
      leadSubmit: "Send my plan request",
      leadSuccess: "Thanks. Your planner request has been submitted.",
      leadFailure: "We could not submit your request right now. Please try again.",
      resultLabels: {
        planFor: "Plan for",
        trustNote: "Planning note",
        partnerActions: "Recommended next steps",
      },
    },
  },
  "zh-cn": {
    siteTitle: "泰国落地准备助手",
    siteDescription: "在出发前拿到你的泰国落地计划。了解怎么支付、选什么 eSIM，以及主方案失效时该怎么应对。",
    brandEyebrow: "泰国 v1",
    brandName: "Arrival Readiness Assistant",
    nav: sharedNav["zh-cn"],
    switchLabel: "EN",
    hero: {
      eyebrow: "在落地前把泰国准备好",
      title: "在舱门打开之前，先把你的泰国落地计划做清楚。",
      lead:
        "提前知道在泰国怎么支付、该用什么 SIM 或 eSIM，以及当银行卡、二维码或应用现场不配合时你该怎么切换备用方案。",
      primaryCta: "获取我的泰国落地计划",
      secondaryCta: "先看支付指南",
      meta: ["面向自由行旅客", "v1 只做泰国", "支持英文和简体中文"],
    },
    promise: {
      eyebrow: "核心定位",
      title: "只做一件事：把落地前准备讲清楚。",
      lead: "这不是钱包，不是支付通道，也不是订车网站，而是帮助游客减少泰国首周摩擦的决策层。",
      items: [
        {
          title: "支付准备",
          body: "知道哪些场景刷国际卡更稳，哪些地方现金更重要，以及为什么不要把泰国二维码当唯一方案。",
        },
        {
          title: "网络准备",
          body: "根据停留天数、流量需求和购买时机，选择更适合的 SIM 或 eSIM。",
        },
        {
          title: "落地备用",
          body: "让第一段路、第一餐和第一笔消费都有备用方案，而不是落地后临时慌张处理。",
        },
      ],
    },
    guides: {
      eyebrow: "Guide-first",
      title: "先看长期有效的指南，再拿到适合你的计划。",
      cards: [
        {
          href: "/thailand/how-to-pay",
          label: "指南 01",
          title: "如何在泰国支付",
          body: "哪里刷卡靠谱，哪里现金更重要，以及本地二维码为什么仍有空档。",
        },
        {
          href: "/thailand/best-esim",
          label: "指南 02",
          title: "泰国 eSIM 选择",
          body: "出发前买和落地后买，各自最适合什么情况。",
        },
        {
          href: "/thailand/airport-arrival",
          label: "指南 03",
          title: "机场落地建议",
          body: "从机场去酒店的第一步该怎么安排，才能避免网站看起来像订车平台。",
        },
      ],
    },
    revenue: {
      eyebrow: "从第一天起就能接 partner",
      title: "收入来自分发与引导，不是代收代付。",
      lead: "v1 先支持 eSIM、保险和机场接送的 affiliate 链接，同时保持网站主叙事仍然是落地准备助手。",
      bullets: [
        "核心收入：旅游 SIM 与 eSIM",
        "第二层收入：旅行保险",
        "第三层收入：机场接送与第一小时交通",
        "分析指标：页面浏览、计划完成、partner 点击和留资",
      ],
    },
    waitlist: {
      eyebrow: "留下方式",
      title: "在真正出发前，把计划留在手边。",
      lead: "留下姓名和一个联系方式，我们会用最适合你的方式继续跟进。",
      namePlaceholder: "你的名字",
      contactPlaceholder: "邮箱、WhatsApp、LINE 或电话",
      submit: "提交我的兴趣",
      channelOptions: [
        { value: "email", label: "邮箱" },
        { value: "whatsapp", label: "WhatsApp" },
        { value: "line", label: "LINE" },
        { value: "phone", label: "电话" },
      ],
      interestOptions: [
        { value: "general", label: "整体落地帮助" },
        { value: "esim", label: "SIM / eSIM" },
        { value: "insurance", label: "旅行保险" },
        { value: "transport", label: "机场接送" },
      ],
      success: "已收到，我们会保留你的兴趣信息。",
      error: "请填写姓名和一个联系方式。",
    },
    footer: {
      title: "Thailand Arrival Readiness Assistant",
      body: "以指南为先、以语言为先，帮助旅客降低落地摩擦，而不是变成支付应用。",
      cta: "打开计划器",
    },
    planner: {
      heroEyebrow: "泰国落地计划器",
      title: "获取我的泰国落地计划",
      lead: "回答几个问题，系统会给出围绕支付、网络和落地备用方案的实际建议。",
      statusReady: "完成左侧问题后，计划会显示在这里。",
      statusGenerated: "推荐已生成。",
      statusError: "请把每个问题都选完，这样结果才会更准确。",
      reset: "重置",
      submit: "生成我的计划",
      fields: {
        originCountry: "你从哪里来？",
        tripLength: "行程时长",
        hasInternationalCard: "你现在有可放心使用的国际卡吗？",
        budgetPreference: "你更在意什么？",
        connectivityNeed: "你预计需要多少流量？",
        buyBeforeArrival: "你愿意在落地前先买好网络吗？",
        contactName: "你的名字",
        contactChannelType: "最佳联系方式",
        contactChannelValue: "联系方式",
        selectedInterest: "希望重点跟进什么？",
      },
      optionCopy: {
        tripLengthBucket: [
          { title: "3 到 5 天", body: "短途城市旅行或第一次来泰国" },
          { title: "6 到 10 天", body: "典型假期，会碰到多种支付场景" },
          { title: "11 到 14 天", body: "停留更久，需要更完整的备用方案" },
        ],
        hasInternationalCard: [
          { title: "有", body: "我会带至少一张国际信用卡或借记卡" },
          { title: "没有", body: "我预计主要依赖现金" },
        ],
        budgetPreference: [
          { title: "尽量省", body: "更关注费用、手续费和预算" },
          { title: "平衡一些", body: "希望成本和省心程度比较均衡" },
          { title: "更顺一点", body: "我更看重落地后的顺畅度" },
        ],
        connectivityNeed: [
          { title: "轻度", body: "地图、聊天、打车、基础浏览" },
          { title: "中度", body: "常规旅行外加社交和图片上传" },
          { title: "重度", body: "热点共享、视频通话或移动办公" },
        ],
        willingToBuyBeforeArrival: [
          { title: "愿意", body: "我想一落地就能联网" },
          { title: "不一定", body: "我想到泰国后再决定" },
        ],
      },
      leadTitle: "把这个方向留下来，并让我们用合适的 partner 路径继续跟进。",
      leadBody: "留下姓名和一个联系方式，就能把你的推荐结果变成下一步动作。",
      leadSubmit: "提交我的计划请求",
      leadSuccess: "已收到，你的计划请求已经提交。",
      leadFailure: "暂时无法提交，请稍后再试。",
      resultLabels: {
        planFor: "适用对象",
        trustNote: "计划说明",
        partnerActions: "推荐下一步",
      },
    },
  },
};

export const getLocaleCopy = (locale: Locale) => localeCopy[locale];
