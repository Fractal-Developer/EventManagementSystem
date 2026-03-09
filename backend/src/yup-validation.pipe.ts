import { Injectable, PipeTransform, ArgumentMetadata, BadRequestException } from '@nestjs/common';
import * as yup from 'yup';

@Injectable()
export class YupValidationPipe implements PipeTransform {
  constructor(private schema: yup.ObjectSchema<Record<string, any>>) {}

  async transform(value: any, metadata: ArgumentMetadata) {
    try {
      await this.schema.validate(value);
      return value;
    } catch (error) {
      throw new BadRequestException(error.errors[0]);
    }
  }
}