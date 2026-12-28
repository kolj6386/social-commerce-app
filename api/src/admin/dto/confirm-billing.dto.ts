import { IsString, MinLength } from 'class-validator'

export class ConfirmBillingDto {
  @IsString()
  @MinLength(1)
  planHandle: string
}
