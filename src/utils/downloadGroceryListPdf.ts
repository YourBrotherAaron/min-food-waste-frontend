import jsPDF from 'jspdf'
import type { IngredientResponse } from '../@types/ingredient'

export function downloadGroceryListPdf(ingredients: IngredientResponse[]) {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' })

    const pageW = 210
    const pageH = 297
    const margin = 20
    const contentW = pageW - margin * 2

    // ── top decorative line ──────────────────────────────────────────────
    doc.setLineWidth(0.5)
    doc.line(margin + 20, 28, pageW - margin - 20, 28)

    // ── title ────────────────────────────────────────────────────────────
    doc.setFont('times', 'normal')
    doc.setFontSize(28)
    doc.setTextColor(30, 30, 30)
    doc.text('Grocery List', pageW / 2, 40, { align: 'center' })

    // ── subtitle line left ───────────────────────────────────────────────
    const subtitleY = 47
    const subtitleText = 'Foodie Planner'
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(80, 80, 80)

    const subtitleTextW = doc.getTextWidth(subtitleText)
    const lineGap = 4
    const lineStartX = pageW / 2 - subtitleTextW / 2 - lineGap - 25
    const lineEndX = pageW / 2 - subtitleTextW / 2 - lineGap

    doc.line(lineStartX, subtitleY, lineEndX, subtitleY)
    doc.text(subtitleText, pageW / 2, subtitleY + 1, { align: 'center' })
    const lineStartX2 = pageW / 2 + subtitleTextW / 2 + lineGap
    const lineEndX2 = pageW / 2 + subtitleTextW / 2 + lineGap + 25
    doc.line(lineStartX2, subtitleY, lineEndX2, subtitleY)

    // ── table setup ──────────────────────────────────────────────────────
    const tableTop = 60
    const rowH = 10
    const col1W = contentW * 0.6
    const col2W = contentW * 0.2
    const col3W = contentW * 0.2
    const checkboxSize = 5
    const checkboxPadding = 3

    const col1X = margin
    const col2X = margin + col1W
    const col3X = margin + col1W + col2W

    const headerColor: [number, number, number] = [143, 163, 143]
    const rowEvenColor: [number, number, number] = [230, 238, 238]
    const rowOddColor: [number, number, number] = [245, 248, 248]

    // header background
    doc.setFillColor(...headerColor)
    doc.rect(col1X, tableTop, contentW, rowH, 'F')

    // header text
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(14)
    doc.setTextColor(0, 0, 0)
    doc.text('Ingredient Name', col1X + checkboxSize + checkboxPadding + 3, tableTop + 6.5)
    doc.text('Amount', col2X + 3, tableTop + 6.5)
    doc.text('Unit', col3X + 3, tableTop + 6.5)

    // header border lines
    doc.setDrawColor(160, 160, 160)
    doc.setLineWidth(0.3)
    doc.line(col2X, tableTop, col2X, tableTop + rowH)
    doc.line(col3X, tableTop, col3X, tableTop + rowH)

    // ── rows ─────────────────────────────────────────────────────────────
    const ROWS_PER_PAGE = Math.floor((pageH - tableTop - margin - 15) / rowH)

    const renderRows = (
        items: IngredientResponse[],
        startY: number,
        isFirstPage: boolean
    ) => {
        let y = startY
        const headerOffset = isFirstPage ? rowH : 0

        items.forEach((ingredient, index) => {
            const rowY = y + headerOffset + index * rowH
            const isEven = index % 2 === 0

            doc.setFillColor(...(isEven ? rowEvenColor : rowOddColor))
            doc.rect(col1X, rowY, contentW, rowH, 'F')

            // column dividers
            doc.setDrawColor(190, 190, 190)
            doc.setLineWidth(0.2)
            doc.line(col2X, rowY, col2X, rowY + rowH)
            doc.line(col3X, rowY, col3X, rowY + rowH)

            // checkbox
            const cbX = col1X + checkboxPadding
            const cbY = rowY + (rowH - checkboxSize) / 2
            doc.setDrawColor(100, 100, 100)
            doc.setLineWidth(0.4)
            doc.roundedRect(cbX, cbY, checkboxSize, checkboxSize, 1, 1)

            // ingredient name
            doc.setFont('helvetica', 'normal')
            doc.setFontSize(10)
            doc.setTextColor(40, 40, 40)
            const nameX = cbX + checkboxSize + checkboxPadding
            doc.text(ingredient.name, nameX, rowY + 6.5)

            // amount
            doc.text(ingredient.amount?.toString() ?? '', col2X + 3, rowY + 6.5)

            // unit
            doc.text(ingredient.unit ?? '', col3X + 3, rowY + 6.5)
        })

        // outer table border
        const tableHeight = headerOffset + items.length * rowH
        doc.setDrawColor(140, 140, 140)
        doc.setLineWidth(0.4)
        doc.rect(col1X, y, contentW, tableHeight)
    }

    // paginate if needed
    const firstPageRows = ingredients.slice(0, ROWS_PER_PAGE)
    renderRows(firstPageRows, tableTop, true)

    let remaining = ingredients.slice(ROWS_PER_PAGE)
    while (remaining.length > 0) {
        doc.addPage()

        const pageRows = remaining.slice(0, ROWS_PER_PAGE + 6)
        renderRows(pageRows, margin, false)
        remaining = remaining.slice(ROWS_PER_PAGE + 6)
    }

    // ── date footer ──────────────────────────────────────────────────────
    const totalPages = doc.getNumberOfPages()
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i)
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(8)
        doc.setTextColor(150, 150, 150)
        const date = new Date().toLocaleDateString('en-GB', {
            day: '2-digit', month: 'long', year: 'numeric'
        })
        doc.text(`Created ${date}`, pageW / 2, pageH - 13, { align: 'center' })
    }

    doc.save('grocery-list.pdf')
}