import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { DataUserSingleton } from '../../../auth/infraestructure/data-singleton/data-user-singleton';
import { User } from '../../../common/application/model/user.interface';

@Component({
  selector: 'app-people',
  standalone: true,
  imports: [],
  templateUrl: './people.component.html',
  styleUrl: './people.component.scss'
})
export class PeopleComponent {

  private http = inject(HttpClient)
  public onPersonDescription = true
  public indexImage = 0

  ngOnInit(): void {
    this.sendGetMany()
  }

  private singleton = DataUserSingleton.getInstance()

  public listPerson: User[] = []

  public target: User = {
    id: '4444',
    name: 'Hannah Owo',
    description: 'Just an e-girl',
    age: '22',
    gender: 'female',
    genderPreference: 'male',
    //location: 'Canada, Toronto',
    image: [
      'https://aestheticwallpapers.io/wallpaper/698423.jpg',
      'https://i0.wp.com/hdwallpapersbest.com/wp-content/uploads/2023/05/amouranth-hottest-jpg.webp?ssl=1',
      'https://th.bing.com/th/id/R.d162d931d6435d961beaf9d4c926f8dc?rik=UWJxJfOWBQtbDA&pid=ImgRaw&r=0'  
    ]
  }

  public changeImageLeft() {
    if (this.indexImage == 0) this.indexImage = this.target.image.length - 1
    else this.indexImage = this.indexImage - 1    
  }

  public changeImageRight() {
    if (this.indexImage == this.target.image.length - 1) this.indexImage = 0
    else this.indexImage = this.indexImage + 1
  }

  public changePersonDescription() {
    this.onPersonDescription = !this.onPersonDescription
  }

  public onLike() {
    this.sendPostLike()
    this.listPerson = this.listPerson.filter( e => e.id !== this.target.id )
    this.target = this.listPerson[0]
    this.indexImage = 0
  }

  public onDislike() {
    this.sendPostDislike()
    this.listPerson = this.listPerson.filter( e => e.id !== this.target.id )
    this.target = this.listPerson[0]  
    this.indexImage = 0
  }

  public sendGetMany() {
    const data = this.singleton.Data
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + data.token
    })
    return this.http.get<any>('http://localhost:3000/like/getmany?page=0&perPage=10', { headers }).subscribe( (res) => {
      if (res) {
        this.listPerson = res
        this.target = res[0]
        //console.log(res)
      }
    })
  }

  public sendPostLike() {
    const data = this.singleton.Data
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + data.token
    })
    const url = 'http://localhost:3000/like/like/' + this.target.id
    return this.http.post<any>(url, {}, { headers }).subscribe( (res) => {
      if (res) {
        console.log(res)
      }
    })
  }
  
  public sendPostDislike() {
    const data = this.singleton.Data
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + data.token
    })
    const url = 'http://localhost:3000/like/dislike/' + this.target.id
    return this.http.post<any>(url, {}, { headers }).subscribe( (res) => {
      if (res) {
        console.log(res)
      }
    })
  }

}
