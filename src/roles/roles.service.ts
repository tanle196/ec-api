import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Permission } from '@/permissions/entities/permission.entity';
import { ILike, In, Repository } from 'typeorm';
import { CreateRoleDto } from './dto/create-role.dto';
import { Role } from './entities/role.entity';
import { UpdateRoleDto } from './dto/update-role.dto';
import { PaginatedResponseDto } from '@/common/dto/pagination.dto';
import { RoleResponseDto } from './dto/role-response.dto';
import { RoleListQueryDto } from './dto/role-list-query.dto';
import { RoleMapper } from './mapper/role.mapper';
import { ADMIN_ROLES } from './constants/admin-roles';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly repo: Repository<Role>,
    @InjectRepository(Permission)
    private readonly permissionRepo: Repository<Permission>,
  ) {}

  async create(data: CreateRoleDto): Promise<Role> {
    const existing = await this.repo.findOne({ where: { name: data.name } });
    if (existing) {
      throw new ConflictException(`Role '${data.name}' already exists`);
    }

    let permissions: Permission[] = [];
    if (data.permissions && data.permissions.length > 0) {
      permissions = await this.permissionRepo.find({
        where: { id: In(data.permissions) },
      });
    }

    const newRole = this.repo.create({
      name: data.name,
      description: data.description,
      permissions,
    });
    return this.repo.save(newRole);
  }

  async findAll(
    query: RoleListQueryDto,
  ): Promise<PaginatedResponseDto<RoleResponseDto>> {
    const { page = 1, limit = 20, name } = query;
    const [roles, total] = await this.repo.findAndCount({
      where: name ? { name: ILike(`%${name}%`) } : {},
      relations: ['permissions'],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data: RoleMapper.toResponseList(roles),
      total,
      page,
      limit,
    };
  }

  async findOne(id: string) {
    const role = await this.repo.findOne({
      where: { id },
      relations: ['permissions'],
    });
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    return role;
  }

  async update(id: string, dto: UpdateRoleDto) {
    const role = await this.findOne(id);

    if (
      dto.name !== undefined &&
      dto.name !== role.name &&
      ADMIN_ROLES.includes(role.name)
    ) {
      throw new ForbiddenException(`Cannot rename the '${role.name}' role`);
    }

    if (dto.name !== undefined) role.name = dto.name;
    if (dto.description !== undefined) role.description = dto.description;

    return this.repo.save(role);
  }

  async remove(id: string) {
    const role = await this.findOne(id);

    if (ADMIN_ROLES.includes(role.name)) {
      throw new ForbiddenException(`Cannot delete the '${role.name}' role`);
    }

    await this.repo.remove(role);
    return { success: true };
  }

  async assignPermissions(roleId: string, permissionIds: string[]) {
    const role = await this.findOne(roleId);
    const permissions = await this.permissionRepo.findBy({
      id: In(permissionIds),
    });
    role.permissions = permissions;
    return this.repo.save(role);
  }
}
