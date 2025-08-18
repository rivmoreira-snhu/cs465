import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminAuthService {
    private _isLoggedIn = new BehaviorSubject<boolean>(this.isLoggedIn());

    public isLoggedIn$ = this._isLoggedIn.asObservable();

    private baseUrl = 'http://localhost:3000/admin';
    private tokenKey = 'secret';

    constructor(private http: HttpClient) { }

    login(username: string, password: string): Observable<any> {
        return this.http.post(`${this.baseUrl}/login`, { username, password }).pipe(
            tap(() => {
                console.log(
                    "LOGIN SUCCESS! "
                )
                localStorage.setItem('isAdmin', 'true');
                this._isLoggedIn.next(true);
            })
        );
    }

    logout() {
        localStorage.removeItem('isAdmin');
        this._isLoggedIn.next(false);
    }

    isLoggedIn(): boolean {
        return localStorage.getItem('isAdmin') === 'true';
    }
}
