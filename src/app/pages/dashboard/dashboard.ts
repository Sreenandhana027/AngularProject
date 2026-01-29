import { Component, OnInit } from '@angular/core';
import { Apiservices } from '../../services/apiservices';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {


users:any=[]
  constructor(private api: Apiservices) { }

  ngOnInit(): void {
    this.getProducts()
  }

  getProducts() {
    this.api.getProductsAPI().subscribe({
      next: (res: any) => {
        console.log(res);
this.users=res

      }, error: (err: any) => {
        console.log("eroor in fetching" + err);

      }
    })
  }
}



