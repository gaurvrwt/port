import type { Metadata } from "next";
import { ContactIntro } from "@/features/contact/contact-intro";

export const metadata: Metadata = { title: "Contact", description: "Contact Gaurav Singh Rawat." };
export default function ContactPage() { return <ContactIntro />; }
