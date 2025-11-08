import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrl: './item.component.css'
})
export class ItemComponent {

  ItemArray:any[]=[];
  itemName:string="";
  itemID: string="";
  itemQuantity:number=0;
  currentItemID="";

  constructor(private http:HttpClient){
this.getAllItems();
  }

  saveItem(){
    let bodyData={
      "itemName":this.itemName,
      "itemID":this.itemID,
      "itemQuantity":this.itemQuantity
    };
    this.http.post("http://127.0.0.1:8000/inventory",bodyData).subscribe((resultData:any)=>{
      console.log(resultData);
      alert("Item successfully added!");
      window.location.reload();
    })
  }

  getAllItems(){
    this.http.get("http://127.0.0.1:8000/inventory").subscribe((resultData:any)=>{
      console.log(resultData);
      this.ItemArray=resultData
    })
  }
  setUpdate(data:any){
    this.itemID=data.itemID;
    this.itemName=data.itemName;
    this.itemQuantity=data.itemQuantity;
    this.currentItemID=data.id;
  }
  UpdateRecords(){
        let bodyData={
      "itemName":this.itemName,
      "itemID":this.itemID,
      "itemQuantity":this.itemQuantity
    };
    this.http.put("http://127.0.0.1:8000/inventory/"+this.currentItemID,bodyData).subscribe((resultData:any)=>{
      console.log(resultData);
      alert("Item Updated Successfully");
      this.itemID="";
      this.itemName="";
      this.itemQuantity=0;
      this.getAllItems();
    })
  }

  setDelete(data:any){
    this.http.delete("http://127.0.0.1:8000/inventory"+"/"+data.id).subscribe((resultData:any)=>{
      console.log(resultData);
      alert("Item Deleted Successfully!");
      this.getAllItems();
    })
  }
}
