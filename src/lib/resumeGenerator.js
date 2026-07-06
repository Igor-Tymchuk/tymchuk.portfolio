import { jsPDF } from "jspdf";
import { translations } from "./translations";

export function generateResumePDF() {
  const t = translations.en;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageW = 210;
  const margin = 20;
  const contentW = pageW - margin * 2;
  let y = margin;

  // Name
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(8, 8, 8);
  doc.text(t.resume.title, margin, y + 8);
  y += 14;

  // Subtitle
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(85, 85, 80);
  doc.text(t.resume.subtitle.toUpperCase(), margin, y);
  y += 4;

  // Orange line
  doc.setDrawColor(255, 77, 0);
  doc.setLineWidth(0.8);
  doc.line(margin, y, pageW - margin, y);
  y += 10;

  // Contact
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(255, 77, 0);
  doc.text(t.resume.sections.contact, margin, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(8, 8, 8);
  const contactInfo = [
    "tymchuk.developer@gmail.com",
    "+38 (096) 131-22-45",
    "linkedin.com/in/ihor-tymchuk",
    "github.com/Igor-Tymchuk",
    "Ukraine / Remote",
  ];
  contactInfo.forEach((line) => {
    doc.text(line, margin, y);
    y += 5;
  });
  y += 5;

  // Profile
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(255, 77, 0);
  doc.text(t.resume.sections.profile, margin, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(8, 8, 8);
  const profileLines = doc.splitTextToSize(t.resume.profile, contentW);
  doc.text(profileLines, margin, y);
  y += profileLines.length * 5 + 5;

  // Technical Skills
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(255, 77, 0);
  doc.text(t.resume.sections.skills, margin, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(8, 8, 8);
  Object.entries(t.resume.techGroups).forEach(([group, items]) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(85, 85, 80);
    doc.text(group + ":", margin, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(8, 8, 8);
    const itemsLines = doc.splitTextToSize(items.join(", "), contentW);
    doc.text(itemsLines, margin, y);
    y += itemsLines.length * 5 + 3;
  });
  y += 3;

  // Soft Skills
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(255, 77, 0);
  doc.text(t.resume.sections.soft, margin, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(8, 8, 8);
  const softLines = doc.splitTextToSize(
    t.resume.softSkills.join(" • "),
    contentW,
  );
  doc.text(softLines, margin, y);
  y += softLines.length * 5 + 5;

  // Projects
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(255, 77, 0);
  doc.text(t.resume.sections.projects, margin, y);
  y += 5;
  t.resume.projects.forEach((p) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(8, 8, 8);
    doc.text("• " + p.name, margin, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(85, 85, 80);
    const descLines = doc.splitTextToSize(p.desc, contentW - 4);
    doc.text(descLines, margin + 4, y);
    y += descLines.length * 4 + 3;
  });

  doc.save("Igor_Tymchuk_CV.pdf");
}
