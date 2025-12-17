import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding implements OnInit {
  courseName: String = 'Angular Learnings';
  current: Date = new Date();
  isActive: boolean = true;
  // right = true
  spanTextColor = 'secondary';
  rollNo: number = 10;
  constructor() {
    // console.log(this.courseName);
    // this.courseName = 'Change the name of the variable';
    // console.log(this.courseName);
  }
  // this will change the value at everyplace after the 5 second
  ngOnInit(): void {
    console.log('ngOnInit CALLED');
    setTimeout(() => {
      console.log('timeout fired');
      this.courseName = 'fuck it';
    }, 2000);
	}
	funcClick() {
		alert("hellow ji")
	}
	optionChange() {
		alert("city name changed")
	}
}
