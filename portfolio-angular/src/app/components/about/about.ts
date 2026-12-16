
import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  signal
} from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About implements AfterViewInit, OnDestroy {

  @ViewChild('aboutSection', { static: true })
  aboutSection!: ElementRef<HTMLElement>;

  // Signal makes UI updates work with zoneless Angular
  isVisible = signal(false);

  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {

    this.observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            this.isVisible.set(true);

            // Stop observing after the first reveal
            this.observer?.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    this.observer.observe(this.aboutSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
