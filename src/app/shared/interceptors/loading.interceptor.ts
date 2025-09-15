import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.showLoading();
    
    return next.handle(request).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          this.hideLoading();
        }
      })
    );
  }


  private showLoading(): void {
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'loading-overlay';
    loadingDiv.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
      ">
        <div style="
          background: white;
          padding: 20px;
          border-radius: 8px;
          text-align: center;
        ">
          <div class="spinner-border text-primary" role="status"></div>
          <div style="margin-top: 10px;">Loading...</div>
        </div>
      </div>
    `;
    document.body.appendChild(loadingDiv);
  }

  private hideLoading(): void {
    const loadingDiv = document.getElementById('loading-overlay');
    if (loadingDiv) {
      loadingDiv.remove();
    }
  }
}
