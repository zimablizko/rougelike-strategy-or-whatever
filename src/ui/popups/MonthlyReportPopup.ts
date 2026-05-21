import { Color, Font, FontUnit, ScreenElement, Text } from 'excalibur';
import type { MonthlyReport } from '../../_common/models/turn.models';
import { FONT_FAMILY } from '../../_common/text';
import { UI_Z } from '../constants/ZLayers';
import { ScreenButton } from '../elements/ScreenButton';
import { ScreenPopup } from '../elements/ScreenPopup';

export interface MonthlyReportPopupOptions {
  x: number;
  y: number;
  report: MonthlyReport;
  onClose?: () => void;
}

export class MonthlyReportPopup extends ScreenPopup {
  constructor(options: MonthlyReportPopupOptions) {
    super({
      x: options.x,
      y: options.y,
      anchor: 'center',
      width: 400,
      height: 310,
      title: `${options.report.month} ${options.report.year} — Monthly Report`,
      z: UI_Z.modalPopup,
      backplateStyle: 'gray',
      closeOnBackplateClick: false,
      showCloseButton: false,
      onClose: options.onClose,
      contentBuilder: (contentRoot) => {
        this.buildContent(contentRoot, options.report);
      },
    });
  }

  private buildContent(root: ScreenElement, report: MonthlyReport): void {
    const white = Color.fromHex('#f0f4f8');
    const muted = Color.fromHex('#8fa8c0');
    const ok = Color.fromHex('#9fe6aa');
    const bad = Color.fromHex('#e05252');
    const goldColor = Color.fromHex('#f5dd90');
    const foodColor = Color.fromHex('#e87461');
    const popColor = Color.fromHex('#e0c6f5');

    let y = 0;
    const line = (text: string, size: number, color: Color, gap = 6) => {
      const el = new ScreenElement({ x: 0, y });
      el.graphics.use(
        new Text({
          text,
          font: new Font({ size, unit: FontUnit.Px, color, family: FONT_FAMILY }),
        })
      );
      root.addChild(el);
      y += size + gap;
    };

    line('You survived another month!', 16, white, 16);

    line('Upkeep', 14, white, 8);
    if (report.upkeepPaid) {
      if (report.foodPaid > 0) {
        line(`  Food consumed: ${report.foodPaid}`, 13, foodColor);
      }
      if (report.goldPaid > 0) {
        line(`  Gold paid: ${report.goldPaid}`, 13, goldColor);
      }
      if (report.foodPaid === 0 && report.goldPaid === 0) {
        line('  No upkeep required.', 13, muted);
      }
      line('  Upkeep covered.', 12, ok, 12);
    } else {
      line('  Upkeep FAILED — not enough resources!', 13, bad, 12);
    }

    line('Population', 14, white, 8);
    line(`  New arrivals this month: ${report.newArrivals}`, 13, popColor);
    line(`  Deaths this month: ${report.deaths}`, 13, report.deaths > 0 ? bad : muted, 16);

    // Content area width = 400 - 14*2 = 372. Button centered: (372 - 140) / 2 = 116
    const btn = new ScreenButton({
      x: 116,
      y,
      width: 140,
      height: 32,
      title: 'Continue',
      idleBgColor: Color.fromHex('#2d6a9f'),
      hoverBgColor: Color.fromHex('#3a7cc0'),
      clickedBgColor: Color.fromHex('#1f5c8a'),
      onClick: () => this.close(),
    });
    root.addChild(btn);
  }
}
