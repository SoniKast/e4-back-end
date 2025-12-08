import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Projet } from '@prisma/client';

@Injectable()
export class ProjetService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Projet[]> {
    return this.prisma.projet.findMany({
      include: {
        client: true,
        interventions: {
          include: {
            materiel: true,
          },
        },
      },
    });
  }

  async findOne(id: number): Promise<Projet | null> {
    return this.prisma.projet.findUnique({
      where: { id },
      include: {
        client: true,
        interventions: {
          include: {
            materiel: true,
          },
        },
      },
    });
  }

  async create(data: { nom: string; dureeTotale: number; clientId?: number }): Promise<Projet> {
    return this.prisma.projet.create({
      data: {
        nom: data.nom,
        dureeTotale: data.dureeTotale,
        clientId: data.clientId
      },
      include: {
        client: true,
        interventions: {
          include: {
            materiel: true,
          },
        },
      },
    });
  }

  async update(id: number, data: { nom?: string; clientId?: number }): Promise<Projet> {
    const updateData: any = {};
    
    if (data.nom !== undefined) {
      updateData.nom = data.nom;
    }
    
    if (data.clientId !== undefined) {
      updateData.clientId = data.clientId;
    }
    
    return this.prisma.projet.update({
      where: { id },
      data: updateData,
      include: {
        client: true,
        interventions: {
          include: {
            materiel: true,
          },
        },
      },
    });
  }

  async remove(id: number): Promise<Projet> {
    return this.prisma.projet.delete({
      where: { id },
      include: {
        interventions: {
          include: {
            materiel: true,
          },
        },
      },
    });
  }

  async getProjectTimeSummary(projetId: number): Promise<{
    totalTime: number;
    remainingTime: number;
    interventions: any[];
    projectDuration: number;
  }> {
    const projet = await this.prisma.projet.findUnique({
      where: { id: projetId },
    });

    if (!projet) {
      throw new Error('Projet non trouvé');
    }

    const interventions = await this.prisma.intervention.findMany({
      where: { projetId },
      include: {
        materiel: true,
      },
    });

    const totalTime = interventions.reduce((sum, intervention) => sum + intervention.duree, 0);
    
    const remainingTime = Math.max(0, projet.dureeTotale - totalTime);

    return {
      totalTime,
      remainingTime,
      interventions,
      projectDuration: projet.dureeTotale,
    };
  }
}