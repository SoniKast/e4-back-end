import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { SalarieGrpcClient, SalarieResponse, GetSalariesResponse, DeleteSalarieResponse } from '../grpc-clients/salarie.client';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';

@ApiTags('Salariés')
@ApiBearerAuth()
@Controller('salaries')
export class SalarieController {
  constructor(private readonly salarieGrpcClient: SalarieGrpcClient) {}

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN', 'MANAGER', 'TECHNICIAN')
  @ApiOperation({ summary: 'Récupérer tous les salariés' })
  @ApiResponse({ status: 200, description: 'Liste des salariés récupérée' })
  @ApiResponse({ status: 401, description: 'Non autorisé' })
  @ApiResponse({ status: 403, description: 'Permissions insuffisantes' })
  async findAll(): Promise<SalarieResponse[]> {
    const response = await this.salarieGrpcClient.getSalaries();
    return response.salaries; // Retourner seulement le tableau des salariés
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN', 'MANAGER', 'TECHNICIAN')
  @ApiOperation({ summary: 'Récupérer un salarié par ID' })
  @ApiParam({ name: 'id', description: 'ID du salarié', type: Number })
  @ApiResponse({ status: 200, description: 'Salarié récupéré avec succès' })
  @ApiResponse({ status: 401, description: 'Non autorisé' })
  @ApiResponse({ status: 403, description: 'Permissions insuffisantes' })
  @ApiResponse({ status: 404, description: 'Salarié non trouvé' })
  async findOne(@Param('id') id: string): Promise<SalarieResponse> {
    return this.salarieGrpcClient.getSalarie(Number(id));
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN', 'MANAGER')
  @ApiOperation({ summary: 'Créer un nouveau salarié' })
  @ApiResponse({ status: 201, description: 'Salarié créé avec succès' })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  @ApiResponse({ status: 401, description: 'Non autorisé' })
  @ApiResponse({ status: 403, description: 'Permissions insuffisantes' })
  async create(@Body() createSalarieDto: { nom: string; prenom: string }): Promise<SalarieResponse> {
    return this.salarieGrpcClient.createSalarie(createSalarieDto);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN', 'MANAGER')
  @ApiOperation({ summary: 'Mettre à jour un salarié' })
  @ApiParam({ name: 'id', description: 'ID du salarié', type: Number })
  @ApiResponse({ status: 200, description: 'Salarié mis à jour avec succès' })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  @ApiResponse({ status: 401, description: 'Non autorisé' })
  @ApiResponse({ status: 403, description: 'Permissions insuffisantes' })
  @ApiResponse({ status: 404, description: 'Salarié non trouvé' })
  async update(
    @Param('id') id: string,
    @Body() updateSalarieDto: { nom: string; prenom: string },
  ): Promise<SalarieResponse> {
    return this.salarieGrpcClient.updateSalarie(Number(id), updateSalarieDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Supprimer un salarié' })
  @ApiParam({ name: 'id', description: 'ID du salarié', type: Number })
  @ApiResponse({ status: 200, description: 'Salarié supprimé avec succès' })
  @ApiResponse({ status: 401, description: 'Non autorisé' })
  @ApiResponse({ status: 403, description: 'Permissions insuffisantes' })
  @ApiResponse({ status: 404, description: 'Salarié non trouvé' })
  async remove(@Param('id') id: string): Promise<DeleteSalarieResponse> {
    return this.salarieGrpcClient.deleteSalarie(Number(id));
  }
}