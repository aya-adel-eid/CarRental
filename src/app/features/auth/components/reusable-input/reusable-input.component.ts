import { Component, forwardRef, Input } from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  FormGroup,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

@Component({
  selector: 'app-reusable-input',
  imports: [],
  templateUrl: './reusable-input.component.html',
  styleUrl: './reusable-input.component.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ReusableInputComponent),
      multi: true,
    },
  ],
})
export class ReusableInputComponent implements ControlValueAccessor {
  @Input() id!: string;
  @Input() type!: string;
  @Input() control: AbstractControl | null = null;
  @Input() label!: string;
  @Input() group: FormGroup | null = null;
  value = '';
  onChange = (value: string) => {};
  disabled = false;
  onTouched = () => {};
  writeValue(obj: any): void {
    this.value = obj;
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
  flag = true;
  toggle() {
    if (this.id == 'password' || this.id == 'password_confirmation') {
      this.flag = !this.flag;
      this.type = this.flag ? 'password' : 'text';
    }
  }
}
