import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { LayoutComponent } from './layout.component';

describe('LayoutComponent', () => {
  let component: LayoutComponent;
  let fixture: ComponentFixture<LayoutComponent>;
  let originalWindow: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, LayoutComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  beforeEach(() => {
    originalWindow = { ...window };
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      value: 1024,
    });
  });

  afterEach(() => {
    Object.assign(window, originalWindow);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize sidebar and navbar based on window width', () => {
    window.innerWidth = 1024;
    component.ngOnInit();
    expect(component.isSidebarActive).toBe(true);
    expect(component.isNavbarExpanded).toBe(true);
    window.innerWidth = 500;
    window.dispatchEvent(new Event('resize'));
    expect(component.isSidebarActive).toBe(false);
    expect(component.isNavbarExpanded).toBe(false);
  });

  it('should toggle sidebar on button click', () => {
    window.innerWidth = 500;
    component.isSidebarActive = false;
    component.toggleSidebar();
    expect(component.isSidebarActive).toBe(true);
    component.toggleSidebar();
    expect(component.isSidebarActive).toBe(false);
  });

  it('should close sidebar on small resolution when a link is clicked', () => {
    window.innerWidth = 768;
    component.isSidebarActive = true;
    component.closeSidebarOnSmallResolution();
    expect(component.isSidebarActive).toBe(false);
  });
});
