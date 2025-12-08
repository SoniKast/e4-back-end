"use strict";
exports.id = 0;
exports.ids = null;
exports.modules = {

/***/ 16:
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ProjetService = void 0;
const common_1 = __webpack_require__(6);
const prisma_service_1 = __webpack_require__(11);
let ProjetService = class ProjetService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.projet.findMany({
            include: {
                client: true,
                interventions: {
                    include: {
                        salarie: true,
                    },
                },
            },
        });
    }
    async findOne(id) {
        return this.prisma.projet.findUnique({
            where: { id },
            include: {
                client: true,
                interventions: {
                    include: {
                        salarie: true,
                    },
                },
            },
        });
    }
    async create(data) {
        return this.prisma.projet.create({
            data: {
                nom: data.nom,
                clientId: data.clientId
            },
            include: {
                client: true,
                interventions: {
                    include: {
                        salarie: true,
                    },
                },
            },
        });
    }
    async update(id, data) {
        const updateData = {};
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
                        salarie: true,
                    },
                },
            },
        });
    }
    async remove(id) {
        return this.prisma.projet.delete({
            where: { id },
            include: {
                interventions: {
                    include: {
                        salarie: true,
                    },
                },
            },
        });
    }
    async getProjectTimeSummary(projetId) {
        const projet = await this.prisma.projet.findUnique({
            where: { id: projetId },
        });
        if (!projet) {
            throw new Error('Projet non trouvé');
        }
        const interventions = await this.prisma.intervention.findMany({
            where: { projetId },
            include: {
                salarie: true,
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
};
exports.ProjetService = ProjetService;
exports.ProjetService = ProjetService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof prisma_service_1.PrismaService !== "undefined" && prisma_service_1.PrismaService) === "function" ? _a : Object])
], ProjetService);


/***/ })

};
exports.runtime =
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ /* webpack/runtime/getFullHash */
/******/ (() => {
/******/ 	__webpack_require__.h = () => ("160f1f745b48429912f3")
/******/ })();
/******/ 
/******/ }
;