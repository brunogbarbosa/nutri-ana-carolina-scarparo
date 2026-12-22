export const site = {
  name: "Ana Carolina Scarparo",
  profession: "Nutricionista",
  title: "Ana Carolina Scarparo | Nutricionista em Londrina",
  // WhatsApp confirmado no link da bio do Instagram (@nutrianascarparo).
  phone: "5543996409922",
  displayPhone: "+55 43 99640-9922",
  contactUrl: "https://wa.me/5543996409922",
  instagram: "https://www.instagram.com/nutrianascarparo/",
  instagramHandle: "@nutrianascarparo",
  description:
    "Ana Carolina Scarparo, nutricionista em Londrina (PR), com atendimento presencial e online. Focos em saúde da mulher, obesidade e emagrecimento — estratégias para resultados que vão além da balança.",
};

export function bookingLink() {
  const message = encodeURIComponent(
    "Olá, Ana! Vim pelo seu site e gostaria de informações para agendar uma consulta.",
  );
  return `https://wa.me/${site.phone}?text=${message}`;
}
