import { Body, Controller, Get, Post } from '@nestjs/common';
import { Service } from './service.entity';
import { ServicesService } from './services.service';

@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post()
  create(
    @Body('name') name: string,
    @Body('description') description: string,
    @Body('environment') environment: string,
  ): Promise<Service> {
    return this.servicesService.create(
      name,
      description,
      environment,
    );
  }

  @Get()
  findAll(): Promise<Service[]> {
    return this.servicesService.findAll();
  }
}