import { CanActivate, Router } from "@angular/router";
import { StudentAuthService } from "../student/student-auth.service";

@Injectable({ providedIn: 'root' })
export class StudentAuthGuard implements CanActivate {
  constructor(private auth: StudentAuthService, private router: Router) {}
  canActivate() {
    if (this.auth.isLoggedIn()) return true;
    this.router.navigate(['/student/login']);
    return false;
  }
}

function Injectable(arg0: { providedIn: string; }): (target: typeof StudentAuthGuard) => void | typeof StudentAuthGuard {
    throw new Error("Function not implemented.");
}
