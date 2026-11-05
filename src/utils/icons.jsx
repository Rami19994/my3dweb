import React from 'react';
import {
  FaCode,
  FaDesktop,
  FaChartBar,
  FaShieldAlt,
  FaBrain,
  FaRobot,
  FaGlobe,
  FaMobileAlt,
  FaDatabase,
  FaCloud,
  FaServer,
  FaPalette,
  FaCogs,
  FaRocket,
  FaLock,
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaTelegram,
  FaTiktok,
  FaEnvelope,
} from 'react-icons/fa';

export const SKILL_ICONS = {
  code: { label: 'برمجة (Code)', Component: FaCode },
  desktop: { label: 'تطبيقات سطح المكتب (Desktop)', Component: FaDesktop },
  chart: { label: 'تحليل بيانات (Analytics)', Component: FaChartBar },
  shield: { label: 'أمن سيبراني (Security)', Component: FaShieldAlt },
  brain: { label: 'ذكاء اصطناعي (AI Brain)', Component: FaBrain },
  robot: { label: 'أتمتة وروبوت (AI Bot)', Component: FaRobot },
  globe: { label: 'تطوير ويب (Web)', Component: FaGlobe },
  mobile: { label: 'تطبيقات موبايل (Mobile)', Component: FaMobileAlt },
  database: { label: 'قواعد بيانات (Database)', Component: FaDatabase },
  cloud: { label: 'سحابة (Cloud)', Component: FaCloud },
  server: { label: 'خوادم وبنية تحتية (Server)', Component: FaServer },
  palette: { label: 'تصميم (Design/3D)', Component: FaPalette },
  cogs: { label: 'أنظمة ERP (Systems)', Component: FaCogs },
  rocket: { label: 'أداء وحلول (Launch)', Component: FaRocket },
  lock: { label: 'حماية وتشفير (Lock)', Component: FaLock },
};

export const SOCIAL_ICONS = {
  linkedin: { label: 'LinkedIn', Component: FaLinkedin },
  github: { label: 'GitHub', Component: FaGithub },
  whatsapp: { label: 'WhatsApp', Component: FaWhatsapp },
  instagram: { label: 'Instagram', Component: FaInstagram },
  facebook: { label: 'Facebook', Component: FaFacebook },
  twitter: { label: 'X / Twitter', Component: FaTwitter },
  youtube: { label: 'YouTube', Component: FaYoutube },
  telegram: { label: 'Telegram', Component: FaTelegram },
  tiktok: { label: 'TikTok', Component: FaTiktok },
  email: { label: 'Email', Component: FaEnvelope },
  website: { label: 'Website', Component: FaGlobe },
};

export function renderSkillIcon(iconKey, size = 40) {
  const entry = SKILL_ICONS[iconKey] || SKILL_ICONS.code;
  const IconComp = entry.Component;
  return <IconComp size={size} />;
}

export function renderSocialIcon(platformKey, size = 20) {
  const entry = SOCIAL_ICONS[platformKey] || SOCIAL_ICONS.website;
  const IconComp = entry.Component;
  return <IconComp size={size} />;
}
