import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-life-cycle-demo',
  standalone: true,
  imports: [],
  templateUrl: './life-cycle-demo.component.html',
  styleUrl: './life-cycle-demo.component.css'
})
export class LifeCycleDemoComponent implements
OnInit,
OnChanges,
DoCheck,
AfterContentInit,
AfterContentChecked,
AfterViewInit,
AfterViewChecked,
OnDestroy
{
  constructor (){
    console.log("1. Constructor Called");
  }
  ngOnInit(): void {
    console.log("2. ngInit Called");
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("3. onChanges Called");
  }

  ngDoCheck(): void {
    console.log("4. DoCheck Called");
  }

  ngAfterContentInit(): void {
    console.log("5. AfterContentInit Called");
  }

  ngAfterContentChecked(): void {
    console.log("6. AfterContentChecked Called");
  }

  ngAfterViewInit(): void {
    console.log("7. AfterViewInit Called");
  }

  ngAfterViewChecked(): void {
    console.log("8. AfterViewChecked Called");
  }

  ngOnDestroy(): void {
    console.log("9. OnDestroy Called");
  }
}
