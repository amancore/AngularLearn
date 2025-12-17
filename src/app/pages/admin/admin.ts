import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
	// OnInit -> run once after component loads
	// AfterViewInit ->  after dom render
	// when we change the route the ngOnDestroy runs, before the components destroy we write the code 
export class Admin implements OnInit, AfterViewInit, OnDestroy{
	constructor() {
		// console.log("hellow ji")
		// property initilization
	}
	ngOnInit(): void { // it runs once, after component 1. apis calls 
		// console.log("ng on init")
	}
	ngAfterViewInit(): void {
		// console.log("ng after view init")
	}
	ngOnDestroy(): void{
		// console.log("ng on destroy")
	}
}
