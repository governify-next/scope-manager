import { Request, Response, NextFunction } from 'express';
import * as organizationService from '../services/organization.service.js';
import { sendSuccess } from '../utils/standardResponse.js';
import type { ExpandMode } from '../types/membership.types.js';
import { Types } from 'mongoose';
import { getPaginationQuery } from '../utils/pagination.js';
import { NotFoundError } from '../utils/customErrors.js';

export const createOrganization = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.createOrganization(
            req.body,
            new Types.ObjectId(req.userAuth!.userId),
        );
        return sendSuccess(res, {
            data: organization,
            httpStatus: 201,
            message: 'Organization created',
        });
    } catch (err) {
        next(err);
    }
};

export const getOrganizations = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { page, limit } = getPaginationQuery(req);
        const { organizations, pagination } = await organizationService.getOrganizations(
            page,
            limit,
        );
        return sendSuccess(res, { data: organizations, pagination });
    } catch (err) {
        next(err);
    }
};

export const searchOrganizations = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { page, limit } = getPaginationQuery(req);
        const { organizations, pagination } = await organizationService.searchOrganizations(
            page,
            limit,
            req.body ?? {},
            req.userAuth!.systemRole,
            req.userAuth!.userId,
        );

        return sendSuccess(res, { data: organizations, pagination });
    } catch (err) {
        next(err);
    }
};

export const getOrganizationByName = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.getOrganizationByNameWithCounts(
            req.params.orgName,
        );
        return sendSuccess(res, { data: organization });
    } catch (err) {
        next(err);
    }
};

export const getOrganizationById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.getOrganizationByIdWithCounts(
            new Types.ObjectId(req.params.orgId),
        );
        return sendSuccess(res, { data: organization });
    } catch (err) {
        next(err);
    }
};

export const updateOrganization = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.updateOrganization(
            req.params.orgName,
            req.body,
        );
        return sendSuccess(res, { data: organization, message: 'Organization updated' });
    } catch (err) {
        next(err);
    }
};

export const deleteOrganization = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await organizationService.deleteOrganization(req.params.orgName);
        return sendSuccess(res, { data: null, message: 'Organization deleted' });
    } catch (err) {
        next(err);
    }
};

export const getRoles = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const roles = await organizationService.getRoles(req.params.orgName);
        return sendSuccess(res, { data: roles, message: 'Organization roles retrieved' });
    } catch (err) {
        next(err);
    }
};

export const addRole = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.addRole(req.params.orgName, req.body);
        return sendSuccess(res, { data: organization, httpStatus: 201, message: 'Role added' });
    } catch (err) {
        next(err);
    }
};

export const updateRole = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.updateRole(
            req.params.orgName,
            req.params.roleName,
            req.body,
        );
        return sendSuccess(res, { data: organization, message: 'Role updated' });
    } catch (err) {
        next(err);
    }
};

export const deleteRole = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.deleteRole(
            req.params.orgName,
            req.params.roleName,
        );
        return sendSuccess(res, { data: organization, message: 'Role deleted' });
    } catch (err) {
        next(err);
    }
};

export const addScopeField = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.addField(
            'scopeFields',
            req.params.orgName,
            req.body,
        );
        return sendSuccess(res, {
            data: organization,
            httpStatus: 201,
            message: 'ScopeField added',
        });
    } catch (err) {
        next(err);
    }
};

export const updateScopeField = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.updateField(
            'scopeFields',
            req.params.orgName,
            req.params.fieldName,
            req.body,
        );
        return sendSuccess(res, { data: organization, message: 'ScopeField updated' });
    } catch (err) {
        next(err);
    }
};

export const deleteScopeField = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.deleteField(
            'scopeFields',
            req.params.orgName,
            req.params.fieldName,
        );
        return sendSuccess(res, { data: organization, message: 'ScopeField deleted' });
    } catch (err) {
        next(err);
    }
};

export const addAgreementField = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.addField(
            'agreementFields',
            req.params.orgName,
            req.body,
        );
        return sendSuccess(res, {
            data: organization,
            httpStatus: 201,
            message: 'AgreementField added',
        });
    } catch (err) {
        next(err);
    }
};

export const updateAgreementField = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.updateField(
            'agreementFields',
            req.params.orgName,
            req.params.fieldName,
            req.body,
        );
        return sendSuccess(res, { data: organization, message: 'AgreementField updated' });
    } catch (err) {
        next(err);
    }
};

export const deleteAgreementField = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.deleteField(
            'agreementFields',
            req.params.orgName,
            req.params.fieldName,
        );
        return sendSuccess(res, { data: organization, message: 'AgreementField deleted' });
    } catch (err) {
        next(err);
    }
};

export const getMembers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const expand = (req.query.expand as ExpandMode) || 'none';
        const members = await organizationService.getMembers(req.params.orgName, expand);
        return sendSuccess(res, { data: members, message: 'Organization members retrieved' });
    } catch (err) {
        next(err);
    }
};

export const addUserToOrganization = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.addUserToOrganization(
            req.params.orgName,
            req.body.username,
        );
        return sendSuccess(res, { data: organization, message: 'User added to organization' });
    } catch (err) {
        next(err);
    }
};

export const removeUserFromOrganization = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        await organizationService.removeUserFromOrganization(
            req.params.orgName,
            req.params.username,
        );
        return sendSuccess(res, { data: null, message: 'User removed from organization' });
    } catch (err) {
        next(err);
    }
};

export const isCurrentUserOrganizationAdmin = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const isAdmin = await organizationService.isOrganizationAdmin(
            req.params.orgName,
            req.userAuth!.userId,
            req.userAuth!.systemRole,
        );
        return sendSuccess(res, { data: { isAdmin } });
    } catch (err) {
        next(err);
    }
};

export const getCurrentUserRoles = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const rolesId = await organizationService.getCurrentUserRoles(
            req.params.orgName,
            req.userAuth!.userId,
        );
        return sendSuccess(res, { data: { rolesId }, message: 'Current user roles retrieved' });
    } catch (err) {
        next(err);
    }
};

export const replaceUserRoles = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const membership = await organizationService.replaceUserRoles(
            req.params.orgName,
            req.params.username,
            req.body,
        );
        return sendSuccess(res, { data: membership, message: 'User roles updated' });
    } catch (err) {
        next(err);
    }
};

export const rotateOrganizationInviteToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const token = await organizationService.rotateOrganizationInviteToken(
            req.params.orgName,
            req.userAuth!.userId,
        );
        return sendSuccess(res, {
            data: token,
            message: 'New invitation token generated for the organization',
        });
    } catch (err) {
        next(err);
    }
};

export const getOrganizationInviteToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const token = await organizationService.getOrganizationInviteToken(req.params.orgName);
        return sendSuccess(res, {
            data: token,
            message: 'Invitation token retrieved for the organization',
        });
    } catch (err) {
        next(err);
    }
};

export const registerInOrganizationWithInviteToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const membership = await organizationService.registerInOrganizationWithInviteToken(
            req.params.token,
            req.body,
        );
        return sendSuccess(res, {
            data: membership,
            message: 'User registered in organization successfully',
        });
    } catch (err) {
        next(err);
    }
};

export const validateInviteToken = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const organization = await organizationService.getOrganizationByInviteToken(
            req.params.token,
        );
        if (!organization) {
            throw new NotFoundError('Invitation not found');
        }
        return sendSuccess(res, {
            data: {
                valid: true,
            },
            message: 'Invitation is valid',
        });
    } catch (err) {
        next(err);
    }
};
