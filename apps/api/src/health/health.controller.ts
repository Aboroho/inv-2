import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiProperty, ApiTags } from '@nestjs/swagger';
import { createHealthStatus } from './health-response';

class HealthResponse {
  @ApiProperty({ example: 'ok' })
  status!: string;

  @ApiProperty({ example: 'business-api' })
  service!: string;

  @ApiProperty({ example: '2026-12-06T00:00:00.000Z' })
  timestamp!: string;
}

@ApiTags('health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'Check API process liveness' })
  @ApiOkResponse({ type: HealthResponse, description: 'API process is running' })
  getHealth(): HealthResponse {
    return createHealthStatus();
  }
}
