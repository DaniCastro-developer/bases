import { Component, signal } from "@angular/core";

@Component({
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})

export class Counter {
  count = 0;
  countSignal = signal(0);

  increment(value: number) {
    this.count += value;
    this.countSignal.update((prev) => prev + value);
  }

  resetCounter() {
    this.count = 0;
    this.countSignal.set(0);
  }
}