// Import Angular's testing utilities
import { TestBed } from '@angular/core/testing';
// Import the component to be tested
import { AppComponent } from './app.component';

/*
  BASICS OF TESTING WITH ANGULAR:

  1. TestBed:
     - Angular's primary testing API for unit tests.
     - Creates a miniature Angular environment (like a test module).
     - Allows you to configure imports, declarations, providers, etc., specifically for the test.
     - For standalone components, you use 'imports' instead of 'declarations'.

     fixture is the testing handle that connects your test to both the component logic and its UI.

  2. fixture (ComponentFixture):
     - A wrapper around the component instance.
     - Provides access to both:
         a) The component instance (its properties and methods)
         b) The rendered DOM (template) for inspection
     - Lets you trigger Angular's change detection to ensure template updates.

  3. fixture.detectChanges():
     - Runs Angular's change detection.
     - Required for bindings in the template to reflect the current component state.
*/
//describe() defines a test group (test suite) for a component, service, or feature.
describe('AppComponent', () => {
  // beforeEach runs before each test case
  beforeEach(async () => {
    // Configure the TestBed for this component
    await TestBed.configureTestingModule({
      imports: [AppComponent] //  Import the standalone component
    }).compileComponents(); // Compile template and CSS
  });

  // Test case 1: Check if the component is created successfully
  it('should create the app', () => {
    // Create a fixture for the component
    const fixture = TestBed.createComponent(AppComponent);
    // Get the component instance from the fixture
    const app = fixture.componentInstance;
    // Expect the component instance to exist (truthy)
    expect(app).toBeTruthy();
  });

  // Test case 2: Check if the component has the correct title property
  it(`should have the '01-Hello-project' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    // Expect the 'title' property to match
    expect(app.parentTitle).toEqual('Amazon India');
  });

  // Test case 3: Check if the title is rendered in the template (DOM)
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    // Trigger change detection so template bindings are applied
    fixture.detectChanges();
    // Access the DOM of the component
    const compiled = fixture.nativeElement as HTMLElement;
    // Query the <h1> element and check its text content
    expect(compiled.querySelector('h1')?.textContent)
      .toContain('Win the world'); // Adjust string to match actual rendered title
  });
});
