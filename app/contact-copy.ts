// Keep contact-specific translations together by message, not by duplicated form blocks.
export const contactCopy = {
  prepare: { es: "Preparar consulta", en: "Prepare inquiry" },
  contactNote: {
    es: "La consulta se prepara en tu dispositivo. Podés abrir tu aplicación de correo para enviarla o contactarnos por LinkedIn.",
    en: "Your inquiry is prepared on your device. Open your email app to send it, or contact us on LinkedIn."
  },
  result: { es: "Tu consulta está lista.", en: "Your inquiry is ready." },
  resultText: {
    es: "Abrí tu correo para revisar y enviar el mensaje, o copiá o descargá el brief. Todavía no se envió ningún mensaje.",
    en: "Open your email app to review and send the message, or copy or download your brief. No message has been sent."
  },
  emailContact: { es: "Escribinos por correo", en: "Email us" },
  linkedinContact: { es: "MarTwin en LinkedIn", en: "MarTwin on LinkedIn" },
  emailBrief: { es: "Abrir correo con la consulta", en: "Open email with inquiry" },
  emailSubject: { es: "Consulta comercial — MarTwin", en: "Business inquiry — MarTwin" },
  copied: { es: "Consulta copiada", en: "Inquiry copied" },
  copy: { es: "Copiar consulta", en: "Copy inquiry" },
  download: { es: "Descargar brief", en: "Download brief" }
} as const;
