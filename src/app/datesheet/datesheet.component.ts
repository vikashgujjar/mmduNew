import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ComponentLoaderService } from '../component-loader.service';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface ExamDateSheetRow {
  year: string;
  month: string;
  institute_name: string;
  programme_full_name: string;
  course: string;
  admission_session_year: string;
  'Sem/Year': string;
  exam_type: string;
  date_of_notification: string;
  exam_index_id: string;
  institute_id: string;
  programme_id: string;
  course_duration_type: string;
  sem_year: string;
}

/** Pre-computed view model for each card, so the template stays light */
interface DateSheetCard {
  key: string;
  month: number;
  institute: string;
  programme: string;
  courses: string[];
  semNum: string;
  semUnit: string;
  examType: string;
  typeClass: 'regular' | 'supp' | 'both';
  sessions: string;
  notified: string;
  isNew: boolean;
  accent: string;
  accentSoft: string;
  haystack: string;
  examIndexId: number;
  instituteId: number;
  programmeId: number;
  courseDurationType: string;
  semYear: number;
}

interface MonthGroup { month: number; label: string; cards: DateSheetCard[]; }

interface DateSheetDetailPaper {
  paper_code: string;
  title_of_paper: string;
  batch: string;
  course: string;
}

interface DateSheetDetailDate {
  date_of_exam: string;
  day: string;
  weekday: string;
  month: string;
  year: string;
  papers: DateSheetDetailPaper[];
}

interface DateSheetDetailHeader {
  exam_title: string;
  exam_type: string;
  date_sheet_type: string;
  mode_of_exam: string;
  start_time: string;
  end_time: string;
  diary_number: string;
  date_of_notification: string;
  institute_name: string;
  programme_id: string;
  programme_name: string;
  programme_full_name: string;
  course_duration_type: string;
  sem_year_disp: string;
  centre_detail: string;
  date_sheet_remarks: string;
}

interface DateSheetDetail {
  header: DateSheetDetailHeader;
  dates: DateSheetDetailDate[];
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

/** Notifications newer than this get a "New" tag */
const NEW_WINDOW_DAYS = 30;

/** Not returned by the API — matches the official date-sheet PDF header exactly */
const UNIVERSITY = {
  name: 'Maharishi Markandeshwar (Deemed to be University)',
  line1: 'MULLANA-AMBALA, 133207 HARYANA (INDIA)',
  line2: 'Established under section 3 of the UGC Act, 1956',
  line3: "(Accredited by NAAC with Grade 'A++')",
  branch: 'Mullana',
  signatory: 'Asstt. Registrar (Examinations)',
  accent: [57, 115, 172] as [number, number, number],
};

@Component({
  selector: 'app-datesheet',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './datesheet.component.html',
  styleUrl: './datesheet.component.css'
})
export class DatesheetComponent implements OnInit {

  rows: ExamDateSheetRow[] = [];
  institutes: string[] = [];

  readonly years: number[] = this.buildYearOptions();
  selectedYear: number = new Date().getFullYear();

  selectedInstitute = '';
  searchTerm = '';
  selectedExamType = '';

  readonly examTypes = [
    { label: 'All', value: '' },
    { label: 'Regular', value: 'Regular' },
    { label: 'Supplementary', value: 'Supplementary' },
  ];

  loading = false;
  error = '';

  monthGroups: MonthGroup[] = [];
  visibleCount = 0;
  visibleInstituteCount = 0;

  readonly currentMonth = new Date().getMonth() + 1;

  private cards: DateSheetCard[] = [];
  private expanded = new Set<string>();

  constructor(
    private componentLoader: ComponentLoaderService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.fetchDateSheet();
  }

  get isCurrentYear(): boolean {
    return Number(this.selectedYear) === new Date().getFullYear();
  }

  private buildYearOptions(): number[] {
    const current = new Date().getFullYear();
    const earliest = 2020;
    const years: number[] = [];
    for (let y = current; y >= earliest; y--) years.push(y);
    return years;
  }

  onYearChange(): void {
    this.fetchDateSheet();
  }

  fetchDateSheet(): void {
    this.loading = true;
    this.error = '';

    this.componentLoader.getExamDateSheet(this.selectedYear).subscribe({
      next: (res: any) => {
        console.log('Exam date sheet response', res);
        if (res && res.status === false) {
          this.error = res.error || 'Unable to load the exam date sheet right now. Please try again later.';
          this.rows = [];
        } else {
          this.rows = res?.data ?? [];
        }

        this.cards = this.rows.map((r, i) => this.toCard(r, i));
        this.institutes = [...new Set(this.cards.map(c => c.institute))].sort();
        if (!this.institutes.includes(this.selectedInstitute)) {
          this.selectedInstitute = '';
        }

        this.expanded.clear();
        this.applyFilters();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Failed to load exam date sheet', err);
        this.error = 'Unable to load the exam date sheet right now. Please try again later.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  /** Re-runs every filter and rebuilds the month groups. Called on any filter change. */
  applyFilters(): void {
    const term = this.searchTerm.trim().toLowerCase();

    const visible = this.cards.filter(c =>
      (!this.selectedInstitute || c.institute === this.selectedInstitute) &&
      (!this.selectedExamType || c.examType.includes(this.selectedExamType)) &&
      (!term || c.haystack.includes(term))
    );

    this.visibleCount = visible.length;
    this.visibleInstituteCount = new Set(visible.map(c => c.institute)).size;

    const byMonth = new Map<number, DateSheetCard[]>();
    for (const c of visible) {
      if (!byMonth.has(c.month)) byMonth.set(c.month, []);
      byMonth.get(c.month)!.push(c);
    }

    this.monthGroups = [...byMonth.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([month, cards]) => ({ month, label: MONTHS[month - 1], cards }));
  }

  setExamType(value: string): void {
    this.selectedExamType = value;
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedInstitute = '';
    this.selectedExamType = '';
    this.applyFilters();
  }

  isExpanded(key: string): boolean {
    return this.expanded.has(key);
  }

  toggleExpand(key: string): void {
    this.expanded.has(key) ? this.expanded.delete(key) : this.expanded.add(key);
  }

  trackByMonth = (_: number, g: MonthGroup) => g.month;
  trackByKey = (_: number, c: DateSheetCard) => c.key;

  downloadingKey: string | null = null;

  openDetail(card: DateSheetCard): void {
    console.log('Opening date sheet detail for', card);
    if (this.downloadingKey) return;
    this.downloadingKey = card.key;

    this.componentLoader.getExamDateSheetDetail({
      exam_index_id: card.examIndexId,
      institute_id: card.instituteId,
      programme_id: card.programmeId,
      course_duration_type: card.courseDurationType,
      sem_year: card.semYear,
    }).subscribe({
      next: (res: any) => {
        this.downloadingKey = null;
        this.cdr.markForCheck();
        if (res?.status && res?.data) {
          this.downloadPdf(res.data as DateSheetDetail);
        } else {
          console.error('Exam date sheet detail: unexpected response', res);
        }
      },
      error: (err) => {
        console.error('Failed to load exam date sheet detail', err);
        this.downloadingKey = null;
        this.cdr.markForCheck();
      },
    });
  }

  private downloadPdf(detail: DateSheetDetail): void {
    const h = detail.header;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const marginX = 40;
    const centerX = pageWidth / 2;
    let y = 44;

    // The original template specifies sizes in CSS px; the standard px->pt
    // conversion (96dpi -> 72dpi) is a flat ×0.75, so sizes here follow that
    // ratio exactly rather than being eyeballed.
    const px = (n: number) => n * 0.75;
    const LINE_HEIGHT = 1.22;

    const centered = (text: string, sizePx: number, color: [number, number, number] = [0, 0, 0], bold = false) => {
      const size = px(sizePx);
      doc.setFontSize(size);
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setTextColor(...color);
      doc.text(text, centerX, y, { align: 'center' });
      y += size * LINE_HEIGHT;
    };

    /** Centers one line with a trailing ordinal ("1st") raised and shrunk, like "Doctor of Pharmacy - 1ˢᵗ Year". */
    const centeredWithOrdinal = (before: string, num: string, suffix: string, after: string, sizePx: number) => {
      const size = px(sizePx);
      const supSize = size * 0.62;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(size);
      const beforeW = doc.getTextWidth(before);
      const numW = doc.getTextWidth(num);
      const afterW = doc.getTextWidth(after);
      doc.setFontSize(supSize);
      const suffixW = doc.getTextWidth(suffix);
      const totalW = beforeW + numW + suffixW + afterW;

      let x = centerX - totalW / 2;
      doc.setFontSize(size);
      doc.text(before, x, y); x += beforeW;
      doc.text(num, x, y); x += numW;
      doc.setFontSize(supSize);
      doc.text(suffix, x, y - size * 0.32); x += suffixW;
      doc.setFontSize(size);
      doc.text(after, x, y);
      y += size * LINE_HEIGHT;
    };

    // University name is left-aligned; every other header line is centered.
    const nameSize = px(28);
    doc.setFontSize(nameSize);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text(UNIVERSITY.name, marginX, y);
    y += nameSize * LINE_HEIGHT;

    centered(UNIVERSITY.line1, 21, [0, 0, 0], true);
    centered(UNIVERSITY.line2, 12);
    centered(UNIVERSITY.line3, 12);
    y += 3;
    centered(`${h.date_sheet_type} Date-Sheet`, 18);

    const durationLabel = h.programme_id === '23' ? 'Professional Examination' : h.course_duration_type;
    const ordinal = h.sem_year_disp.match(/^(\d+)(st|nd|rd|th)$/i);
    if (ordinal) {
      centeredWithOrdinal(`${h.programme_full_name} - `, ordinal[1], ordinal[2], ` ${durationLabel}`, 18);
    } else {
      centered(`${h.programme_full_name} - ${h.sem_year_disp} ${durationLabel}`, 18);
    }

    centered(h.institute_name, 14);
    centered(`${h.exam_title} Examinations`, 18);
    centered(`( ${h.exam_type} )`, 18);
    centered(`Time of Examination : ${h.start_time} to ${h.end_time}`, 18);
    centered(`Mode of Examination : ${h.mode_of_exam === '1' ? 'On Line' : 'Off Line'}`, 18);
    if (h.centre_detail) centered(`Exam Centre : ${h.centre_detail}`, 18);

    // Red disclaimer under the header — the PDF is built from ERP data, not the
    // signed original. Wrapped to the page width since it's longer than one line.
    const disclaimerSize = px(13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(disclaimerSize);
    doc.setTextColor(200, 0, 0);
    const disclaimer: string[] = doc.splitTextToSize(
      'This date sheet is system-generated.\nPlease verify it against the officially signed date sheet circulated by the concerned department.',
      pageWidth - marginX * 2
    );
    doc.text(disclaimer, centerX, y, { align: 'center' });
    y += disclaimer.length * disclaimerSize * LINE_HEIGHT;
    doc.setTextColor(0, 0, 0);

    y += 6;

    // One row per exam date, matching the official date-sheet: the
    // Month/Year is only printed once, the first time it's seen (at the top
    // of that cell), with the Day/Weekday pushed to the bottom of the same
    // cell. Rows that don't start a new month just show Day/Weekday normally.
    // Multiple papers on the same date are stacked within the Paper
    // Code / Title of Paper cells.
    const rows: string[][] = [];
    const monthHeaderRow = new Set<number>();
    const dayWeekdayByRow: string[] = [];
    const papersByRow: DateSheetDetailPaper[][] = [];
    let lastMonthYear = '';
    for (const d of detail.dates) {
      const monthYear = `${d.month}, ${d.year}`;
      const dayWeekday = `${d.day}, ${d.weekday}`;
      const isNewMonth = monthYear !== lastMonthYear;
      lastMonthYear = monthYear;

      const rowIndex = rows.length;
      if (isNewMonth) monthHeaderRow.add(rowIndex);
      dayWeekdayByRow[rowIndex] = dayWeekday;
      papersByRow[rowIndex] = d.papers;

      rows.push([
        isNewMonth ? monthYear : dayWeekday,
        d.papers.map(p => p.paper_code).join('\n\n'),
        // Kept for autoTable's own width/height layout calculation only —
        // the actual drawing is fully replaced in didDrawCell below so the
        // title and subtext can use their own distinct size/weight/colour.
        d.papers.map(p => `${p.title_of_paper}\nFor the Session ${p.batch} [${p.course}]`).join('\n\n'),
      ]);
    }

    const titleSize = px(15);
    const subtextSize = px(13);

    // Reserved so nothing — table, notes, or the signature block — ever
    // renders into the fixed "Page No X of Y" footer drawn at the very end.
    const FOOTER_RESERVE = 50;
    const usableBottom = pageHeight - FOOTER_RESERVE;

    autoTable(doc, {
      startY: y,
      head: [['Date Of Exam', 'Paper Code', 'Title Of Paper']],
      body: rows,
      theme: 'plain',
      // Move a row that doesn't fit to the next page whole. Splitting it would
      // create a continuation row with index -1 (no entry in papersByRow), and the
      // manually drawn paper text below can't be split across pages anyway.
      rowPageBreak: 'avoid',
      styles: { fontSize: px(15), cellPadding: { top: 4, bottom: 4, left: 0, right: 8 }, valign: 'top' },
      headStyles: {
        fontStyle: 'bold', fontSize: px(16),
        lineColor: [0, 0, 0], lineWidth: { top: 1.5, bottom: 1.5 },
      },
      bodyStyles: { lineColor: [0, 0, 0], lineWidth: { bottom: 1.5 } },
      columnStyles: {
        0: { cellWidth: 85 },
        1: { cellWidth: 100 },
        2: { cellWidth: 'auto' },
      },
      margin: { left: marginX, right: marginX, bottom: FOOTER_RESERVE },
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 2) {
          // Blank the cell's own text entirely — it's only drawn manually in
          // didDrawCell below. Leaving the original text in place would still
          // embed it as a real (if invisible) text object in the PDF, which
          // duplicates everything in copy/search/accessibility even though
          // it's painted over. Force the row tall enough for the manual
          // content first, since removing the text would otherwise shrink
          // the auto-computed row height.
          const papers = papersByRow[data.row.index] ?? [];
          const neededHeight = papers.reduce((sum) => sum + titleSize * 1.15 + subtextSize * 1.15 + 3, 0)
            + data.cell.padding('top') + data.cell.padding('bottom');
          data.row.height = Math.max(data.row.height, neededHeight);
          data.cell.text = [];
        }
      },
      didDrawCell: (data) => {
        if (data.section === 'body' && data.column.index === 0 && monthHeaderRow.has(data.row.index)) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(px(15));
          doc.setTextColor(0, 0, 0);
          doc.text(
            dayWeekdayByRow[data.row.index],
            data.cell.x + data.cell.padding('left'),
            data.cell.y + data.cell.height - data.cell.padding('bottom')
          );
        }

        if (data.section === 'body' && data.column.index === 2) {
          // The cell's own text was blanked in didParseCell above, so this is
          // the only place each paper's title/subtext actually gets drawn.
          let ty = data.cell.y + data.cell.padding('top') + titleSize * 0.85;
          for (const p of papersByRow[data.row.index] ?? []) {
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(titleSize);
            doc.setTextColor(0, 0, 0);
            doc.text(p.title_of_paper, data.cell.x + data.cell.padding('left'), ty);
            ty += titleSize * 1.15;

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(subtextSize);
            doc.setTextColor(90, 90, 90);
            doc.text(`For the Session ${p.batch} [${p.course}]`, data.cell.x + data.cell.padding('left'), ty);
            ty += subtextSize * 1.15 + 3;
          }
        }
      },
    });

    y = (doc as any).lastAutoTable.finalY + 16;

    if (h.mode_of_exam !== '1') {
      const notes = [
        'On getting the question paper and before answering it, the candidates should check up and ensure that they have been supplied with the correct question paper. If the question paper is not correct they may ask the Centre Supdt./Asstt. Supdt. for the same. Complaints in this regard after the examination shall not be entertained.',
        'The Mobile Phone/Microphone/Digital Watch or any other electronic devices are not allowed in the Examination Centre. In case any kind of such instrument is found in the possession of any candidate during the course of examination, the same will not be returned to him/her and action will be taken under the ordinance governing use of unfair means cases.',
        'Number shown in brackets is for office use only.',
        'Students will be allowed to enter in the Examination Center, 30 minutes before commencement of examination.',
      ];
      if (h.date_sheet_remarks) notes.push(h.date_sheet_remarks);

      // "NOTE:" sits on the same line as item 1; every item uses a hanging
      // indent so wrapped lines align under the text, not under the number.
      const noteSize = px(14);
      const lineH = noteSize * 1.15;
      doc.setFontSize(noteSize);
      const noteLabelW = doc.getTextWidth('NOTE:') + 10;
      const numX = marginX + noteLabelW;
      const numColW = 18;
      const textX = numX + numColW;

      notes.forEach((note, i) => {
        const lines = doc.splitTextToSize(note, pageWidth - marginX - textX);
        if (y + lines.length * lineH > usableBottom) { doc.addPage(); y = 50; }

        doc.setTextColor(0, 0, 0);
        if (i === 0) {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(noteSize);
          doc.text('NOTE:', marginX, y);
        }
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(noteSize);
        doc.text(`${i + 1}.`, numX, y);
        doc.text(lines, textX, y);
        y += lines.length * lineH + 5;
      });
    }

    y += 10;
    // The signature block below is a fixed ~84pt tall (branch/dated, endst.
    // no, forwarding line, signatory) — only break the page if that whole
    // block won't actually fit before the reserved footer zone.
    const SIGNATURE_BLOCK_HEIGHT = 84;
    if (y + SIGNATURE_BLOCK_HEIGHT > usableBottom) { doc.addPage(); y = 50; }

    const footerLeftSize = px(14);
    const footerRightSize = px(16);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(footerLeftSize);
    doc.text(`${UNIVERSITY.branch}\nDated:-${h.date_of_notification}`, marginX, y);
    doc.setFontSize(footerRightSize);
    doc.text('CONTROLLER OF EXAMINATIONS', pageWidth - marginX, y, { align: 'right' });
    y += 32;
    doc.setFontSize(footerLeftSize);
    doc.text(`Endst. No.-${h.diary_number}`, marginX, y);
    doc.setFontSize(footerRightSize);
    doc.text(`Dated:-${h.date_of_notification}`, pageWidth - marginX, y, { align: 'right' });
    y += 20;
    doc.text('A copy of the above is forwarded to all concerned for information and necessary action.', marginX, y);
    y += 32;
    doc.text(UNIVERSITY.signatory, pageWidth - marginX, y, { align: 'right' });

    // "Page No X of Y" footer, with a rule above it, on every page.
    const pageCount = doc.getNumberOfPages();
    for (let p = 1; p <= pageCount; p++) {
      doc.setPage(p);
      const footerY = pageHeight - 36;
      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(0.75);
      doc.line(marginX, footerY - 10, pageWidth - marginX, footerY - 10);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(0, 0, 0);
      doc.text(`Page No ${p} of ${pageCount}`, pageWidth - marginX, footerY, { align: 'right' });
    }

    const fileName = `DateSheet_${h.institute_name}_${h.programme_name}_${h.sem_year_disp}`
      .replace(/[^\w-]+/g, '_')
      .replace(/_+/g, '_') + '.pdf';
    doc.save(fileName);
  }

  // ---------- helpers ----------

  private toCard(r: ExamDateSheetRow, i: number): DateSheetCard {
    const institute = this.clean(r.institute_name);
    const programme = this.titleCaseIfUpper(this.clean(r.programme_full_name));
    const courses = [...new Set(this.splitList(r.course))];
    const [semNum = '', unitRaw = ''] = this.clean(r['Sem/Year']).split(' ');
    const examType = this.clean(r.exam_type);
    const hasReg = examType.includes('Regular');
    const hasSupp = examType.includes('Supplementary');
    const notifiedDate = new Date(r.date_of_notification);
    const ageDays = (Date.now() - notifiedDate.getTime()) / 86_400_000;
    const hue = this.hue(institute);

    return {
      key: String(i),
      month: Number(r.month),
      institute,
      programme,
      courses,
      semNum,
      semUnit: unitRaw.toLowerCase().startsWith('sem') ? 'Sem' : 'Year',
      examType,
      typeClass: hasReg && hasSupp ? 'both' : hasSupp ? 'supp' : 'regular',
      sessions: this.sessionLabel(r.admission_session_year),
      notified: isNaN(notifiedDate.getTime())
        ? r.date_of_notification
        : notifiedDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      isNew: ageDays >= 0 && ageDays <= NEW_WINDOW_DAYS,
      accent: `hsl(${hue}, 62%, 40%)`,
      accentSoft: `hsl(${hue}, 80%, 95%)`,
      haystack: [institute, programme, courses.join(' '), r['Sem/Year'], examType]
        .join(' ').toLowerCase(),
      examIndexId: Number(r.exam_index_id),
      instituteId: Number(r.institute_id),
      programmeId: Number(r.programme_id),
      courseDurationType: r.course_duration_type,
      semYear: Number(r.sem_year),
    };
  }

  /** Collapses double spaces (e.g. "M. M. Engineering  College") and trims */
  private clean(s: string): string {
    return (s || '').replace(/\s+/g, ' ').trim();
  }

  private splitList(s: string): string[] {
    return (s || '').split('|').map(x => this.clean(x)).filter(Boolean);
  }

  /** "2021| 2022| 2023" -> "2021–2023"; non-contiguous -> "2018, 2020" */
  private sessionLabel(s: string): string {
    const years = this.splitList(s).map(Number).filter(n => !isNaN(n)).sort((a, b) => a - b);
    if (!years.length) return s;
    if (years.length === 1) return String(years[0]);
    const contiguous = years.every((y, i) => i === 0 || y - years[i - 1] === 1);
    return contiguous ? `${years[0]}–${years[years.length - 1]}` : years.join(', ');
  }

  /** "BACHELOR OF ARTS" -> "Bachelor of Arts" (leaves mixed-case text alone) */
  private titleCaseIfUpper(s: string): string {
    if (s !== s.toUpperCase()) return s;
    return s.toLowerCase().replace(/\b(\w)/g, m => m.toUpperCase()).replace(/\bOf\b/g, 'of');
  }

  /** Stable colour per institute */
  private hue(s: string): number {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
    return h;
  }
}