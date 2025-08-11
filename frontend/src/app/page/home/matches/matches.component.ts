import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { DataUserSingleton } from '../../../auth/infraestructure/data-singleton/data-user-singleton';
import { User } from '../../../common/application/model/user.interface';

@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.scss'
})
export class MatchesComponent {

  private http = inject(HttpClient)
  private singleton = DataUserSingleton.getInstance()
  public listPerson: User[] = []
  
  ngOnInit(): void {
    this.sendGetMany()
  }

  public sendGetMany() {
    const data = this.singleton.Data
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + data.token
    })
    return this.http.get<any>('http://localhost:3000/like/getmanymatches?page=0&perPage=10', { headers }).subscribe( (res) => {
      if (res) {
        this.listPerson = res
      }
    })
  }


}


