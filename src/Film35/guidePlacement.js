// 35mm contributors · GPL-2.0
// All coordinates are local to the fullscreen dialog, including with interface zoom.
const clamp = (v, min, max) => Math.max(min, Math.min(v, max));

function placement(width, height, card, anchor) {
    const gap = 72;
    const margin = 12;
    const w = card.width, h = card.height;
    const { x, y, right, bottom } = anchor;
    const cx = (x + right) / 2, cy = (y + bottom) / 2;
    const inside = x >= 0 && y >= 0 && right <= width && bottom <= height;
    if (!inside || right - x < 12 || bottom - y < 10 || w + margin * 2 > width || h + margin * 2 > height) return null;
    const pad = Math.min(7, x, y, width - right, height - bottom);
    const target = { left: x-pad, top: y-pad, width: right-x+2*pad, height: bottom-y+2*pad };
    const left = clamp(cx - w * (cx > width / 2 ? .71 : .29), margin, width - w - margin);
    const top = clamp(cy - h / 2, margin, height - h - margin);
    // Start near the card, curve toward the highlighted control. Leave 12px at both ends.
    if (bottom + pad + gap + h + margin <= height || y - pad - gap - h >= margin) {
        const below = bottom + pad + gap + h + margin <= height;
        const dir = below ? 1 : -1;
        const endY = (below ? bottom + pad : y - pad) + dir * 12;
        const fromX = clamp(cx + (cx > width / 2 ? -48 : 48), left + 32, left + w - 32);
        return { target, left, top: below ? bottom + pad + gap : y - pad - gap - h,
            arrow: [fromX, endY + dir * 51, cx, endY + dir * 44, cx, endY] };
    }
    if (right + pad + gap + w + margin <= width || x - pad - gap - w >= margin) {
        const after = right + pad + gap + w + margin <= width;
        const dir = after ? 1 : -1;
        const endX = (after ? right + pad : x - pad) + dir * 12;
        const fromY = clamp(cy + 42, top + 36, top + h - 36);
        return { target, top, left: after ? right + pad + gap : x - pad - gap - w,
            arrow: [endX + dir * 51, fromY, endX + dir * 44, cy, endX, cy] };
    }
    // A small or heavily zoomed viewport needs a single, scrollable card.
    return null;
}

module.exports = placement;
