import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-installments-summary',
  imports: [],
  templateUrl: './installments-summary.component.html',
  styleUrl: './installments-summary.component.css',
})
export class InstallmentsSummaryComponent {
  installments = input.required<any[]>();

  paidCount = computed(() => this.installments().filter((i) => i.status === 'paid').length);
  paidTotal = computed(() =>
    this.installments()
      .filter((i) => i.status === 'paid')
      .reduce((s, i) => s + parseFloat(i.amount), 0)
      .toFixed(2),
  );
  remaining = computed(() =>
    (
      parseFloat(this.installments()[0]?.order?.total_price ?? '0') - parseFloat(this.paidTotal())
    ).toFixed(2),
  );
  progress = computed(() => Math.round((this.paidCount() / this.installments().length) * 100));
}
