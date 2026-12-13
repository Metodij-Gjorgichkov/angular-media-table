import { HttpErrorResponse } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

export interface ErrorDetails {
  status: string | null;
  message: string;
}

@Service()
export class ErrorToastService {
  private readonly snackBar = inject(MatSnackBar);

  show(error: unknown): void {
    const { status, message } = this.describeError(error);

    this.snackBar.open(`${status}: ${message}`, 'Close', {
      duration: 6000,
      verticalPosition: 'bottom',
      horizontalPosition: 'center',
      panelClass: 'error-toast',
    });
  }

  private describeError(error: unknown): ErrorDetails {
    if (!(error instanceof HttpErrorResponse)) {
      return { status: null, message: 'Something went wrong. Please try again later.' };
    }
    // might change later error.error.error, not the best way def
    const label = error.status === null ? 'Error' : error.status === 0 ? 'No connection' : `Error ${error.status}`;
    const serverMessage = error.status === 0 ? null : error.error?.error
    return {
      status: label,
      message: serverMessage ?? 'The request failed. Please try again.',
    };
  }

}
