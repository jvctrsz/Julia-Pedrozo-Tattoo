import { getWorkCode } from "@/src/types/work";

export const WHATSAPP_PHONE = "5566999300161";
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá, Julia! Vi seu portfólio e gostaria de conversar sobre uma ideia para minha próxima tatuagem.",
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${WHATSAPP_MESSAGE}`;

export const AVAILABLE_WORKS_WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá, Julia! Vi uma arte disponível no seu site e gostaria de saber mais sobre ela.",
);
export const AVAILABLE_WORKS_WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${AVAILABLE_WORKS_WHATSAPP_MESSAGE}`;

export function getAvailableWorkWhatsAppUrl(
  title: string | undefined,
  workId: string | number,
) {
  const workName = title ? `"${title}"` : "esta arte disponível";
  const workCode = getWorkCode(workId);

  const safeMessage = encodeURIComponent(
    `Olá, Julia! Gostaria de fazer um orçamento para a arte ${workName}.\nCódigo da arte: ${workCode}. Vou anexar a imagem nesta conversa.`,
  );

  return `https://wa.me/${WHATSAPP_PHONE}?text=${safeMessage}`;
}

export const INSTAGRAM_HANDLE = "@jpyotattoo";
export const INSTAGRAM_URL = "https://www.instagram.com/jpyotattoo/";
