import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LoginService } from 'src/app/shared/services/loginService';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  constructor(
    private router: Router,
    private routeSnapshot: ActivatedRoute,
    private loginService: LoginService,
    private fb: FormBuilder,
    private toastrService: ToastrService,
  ) { }

  loginForm!: FormGroup;
  signUpForm!: FormGroup;

  isLogin: boolean = true;


  departments = ['Teaching Staff', 'Cleaning Staff', 'Management Staff', 'Operation Staff'];


  ngOnInit(): void {
    this.makeForm();
  }



  makeForm() {
    this.routeSnapshot.data.subscribe(res => {
      console.log(res['login'])
      if (res['login']) {

        this.loginForm = this.fb.group({
          username: ['', Validators.required],
          password: ['', Validators.required],

        });

      } else {
        this.isLogin = false
        this.signUpForm = this.fb.group({
          name: ['', Validators.required],
          username: ['', Validators.required],
          email: ['', [Validators.required, Validators.email]],
          phone: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
          department: ['', Validators.required],
          password: ['', Validators.required],
          image: [''],
        });

      }

    })

  }

  submit(value: any) {


    if (this.isLogin && this.loginForm.valid) {

      this.loginService.login(value).subscribe({
        next: (res) => {
          console.log(res);
          if (res) {
            this.router.navigate(['/layout']);
            this.toastrService.success('Login Successful', 'Success');
          } else {
            this.toastrService.error('Invalid Credentials', 'Error');
            this.loginForm.reset();
            this.markastouched('login');
          }
        },
        error: (err) => {
          this.toastrService.error('Invalid Credentials', 'Error');
          this.loginForm.reset();
          this.markastouched('login');
        }
      }

      )

    } else if (!this.isLogin && this.signUpForm.valid) {

      this.loginService.register(value).subscribe({

        next: (res) => {
          console.log(res);
          if (res) {
            this.router.navigate(['/layout']);
            this.toastrService.success('Registration Successful', 'Success');
          } else {
            this.toastrService.error('Registration Failed', 'Error');
            this.signUpForm.reset();
            this.markastouched('register');
          }
        }, error: (err) => {
          this.toastrService.error('Registration Failed', 'Error');
          this.signUpForm.reset();
          this.markastouched('register');
        }

      });

    } else {

    }
  }

  toggleForm(s: string) {
    console.log(s)
    if (s == 'login') {
      this.router.navigate(['/login']);
    } else {
      this.router.navigate(['/register']);
    }

  }

  markastouched(type: string) {
    if (type === 'login') {
      Object.keys(this.loginForm.controls).forEach(field => {
        const control = this.loginForm.get(field);
        control?.markAsTouched({ onlySelf: true });
      });
    } else {
      Object.keys(this.signUpForm.controls).forEach(field => {
        const control = this.signUpForm.get(field);
        control?.markAsTouched({ onlySelf: true });
      });
    }
  }





  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.signUpForm.patchValue({
          image: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  }
}
