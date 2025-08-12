import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  standalone: true,
  imports: [RouterModule, CommonModule],
})
export class LayoutComponent {
  isSidebarActive = window.innerWidth > 768;
  isNavbarExpanded = window.innerWidth > 768;

  toggleSidebar(): void {
    if (window.innerWidth <= 768) {
      this.isSidebarActive = !this.isSidebarActive;
      this.isNavbarExpanded = false;
    }
  }

  ngOnInit(): void {
    window.addEventListener('resize', () => {
      this.isSidebarActive = window.innerWidth > 768;
      this.isNavbarExpanded = window.innerWidth > 768;
    });
  }

  closeSidebarOnSmallResolution(): void {
    if (window.innerWidth <= 768) {
      this.isSidebarActive = false;
    }
  }
}
