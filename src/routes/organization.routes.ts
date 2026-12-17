import { Router } from 'express';
import * as organizationController from '../controllers/organization.controller.js';
import {
    validateOrganization,
    validateRole,
    validateField,
    existingOrganization,
    existingRole,
    existingField,
    validateExistingRoleNamesBody,
    uniqueRole,
    maxRoles,
    uniqueField,
    hasOrgRole,
    notAdminRole,
    validateSearchOrganizations,
    creatorMustKeepAdminRole,
    existingOrganizationByInviteToken,
} from '../middlewares/organization.validator.js';
import {
    hasSystemRole,
    checkUserAuthentication,
    checkServiceAuthentication,
    isService,
} from '../middlewares/authenticator.validator.js';
import {
    existingMembership,
    maxMembers,
    notSelfRemoval,
    validateExpand,
    hasOrgMembership,
} from '../middlewares/membership.validator.js';
import { SystemRole } from '../types/systemRole.js';
import { anyOf } from '../middlewares/anyof.validator.js';

export const organizationRoutes = Router();

// Organization
organizationRoutes.post(
    '/organizations',
    checkUserAuthentication,
    hasSystemRole(SystemRole.ADMIN),
    validateOrganization,
    organizationController.createOrganization,
);
organizationRoutes.get(
    '/organizations',
    anyOf(checkUserAuthentication, checkServiceAuthentication),
    anyOf(hasSystemRole(SystemRole.SUPERADMIN), isService),
    organizationController.getOrganizations,
);
organizationRoutes.post(
    '/organizations/search',
    checkUserAuthentication,
    validateSearchOrganizations,
    organizationController.searchOrganizations,
);
organizationRoutes.get(
    '/organizations/id/:orgId',
    anyOf(checkUserAuthentication, checkServiceAuthentication),
    existingOrganization,
    anyOf(hasOrgMembership, hasSystemRole(SystemRole.SUPERADMIN), isService),
    organizationController.getOrganizationById,
);
organizationRoutes.get(
    '/organizations/:orgName',
    anyOf(checkUserAuthentication, checkServiceAuthentication),
    existingOrganization,
    anyOf(hasOrgMembership, hasSystemRole(SystemRole.SUPERADMIN), isService),
    organizationController.getOrganizationByName,
);
organizationRoutes.put(
    '/organizations/:orgName',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    validateOrganization,
    organizationController.updateOrganization,
);
organizationRoutes.delete(
    '/organizations/:orgName',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    organizationController.deleteOrganization,
);

// Roles
organizationRoutes.get(
    '/organizations/:orgName/roles',
    anyOf(checkUserAuthentication, checkServiceAuthentication),
    existingOrganization,
    anyOf(hasOrgMembership, hasSystemRole(SystemRole.SUPERADMIN), isService),
    organizationController.getRoles,
);
organizationRoutes.post(
    '/organizations/:orgName/roles',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    validateRole,
    uniqueRole,
    maxRoles,
    organizationController.addRole,
);
organizationRoutes.get(
    '/organizations/:orgName/roles/me',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgMembership, hasSystemRole(SystemRole.SUPERADMIN)),
    organizationController.getCurrentUserRoles,
);
organizationRoutes.put(
    '/organizations/:orgName/roles/:roleName',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    notAdminRole,
    existingRole('params'),
    validateRole,
    uniqueRole,
    organizationController.updateRole,
);
organizationRoutes.delete(
    '/organizations/:orgName/roles/:roleName',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    notAdminRole,
    existingRole('params'),
    organizationController.deleteRole,
);

// ScopeFields
organizationRoutes.post(
    '/organizations/:orgName/scopeFields',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    validateField,
    uniqueField('scopeFields'),
    organizationController.addScopeField,
);
organizationRoutes.put(
    '/organizations/:orgName/scopeFields/:fieldName',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    existingField('scopeFields'),
    validateField,
    uniqueField('scopeFields'),
    organizationController.updateScopeField,
);
organizationRoutes.delete(
    '/organizations/:orgName/scopeFields/:fieldName',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    existingField('scopeFields'),
    organizationController.deleteScopeField,
);

// AgreementFields
organizationRoutes.post(
    '/organizations/:orgName/agreementFields',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    validateField,
    uniqueField('agreementFields'),
    organizationController.addAgreementField,
);
organizationRoutes.put(
    '/organizations/:orgName/agreementFields/:fieldName',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    existingField('agreementFields'),
    validateField,
    uniqueField('agreementFields'),
    organizationController.updateAgreementField,
);
organizationRoutes.delete(
    '/organizations/:orgName/agreementFields/:fieldName',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    existingField('agreementFields'),
    organizationController.deleteAgreementField,
);

// Organization Members
organizationRoutes.get(
    '/organizations/:orgName/members',
    anyOf(checkUserAuthentication, checkServiceAuthentication),
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN), isService),
    validateExpand,
    organizationController.getMembers,
);
organizationRoutes.post(
    '/organizations/:orgName/members',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    existingMembership(false, 'body'),
    maxMembers,
    organizationController.addUserToOrganization,
);

organizationRoutes.delete(
    '/organizations/:orgName/members/:username',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    existingMembership(true, 'params'),
    notSelfRemoval,
    organizationController.removeUserFromOrganization,
);

organizationRoutes.get(
    '/organizations/:orgName/members/me/admin',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgMembership, hasSystemRole(SystemRole.SUPERADMIN)),
    organizationController.isCurrentUserOrganizationAdmin,
);

organizationRoutes.post(
    '/organizations/:orgName/members/:username/roles',
    checkUserAuthentication,
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN)),
    existingMembership(true, 'params'),
    validateExistingRoleNamesBody,
    creatorMustKeepAdminRole,
    organizationController.replaceUserRoles,
);

// Organization Invite Token
organizationRoutes.post(
    '/organizations/:orgName/invite',
    anyOf(checkUserAuthentication, checkServiceAuthentication),
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN), isService),
    organizationController.rotateOrganizationInviteToken,
);
organizationRoutes.get(
    '/organizations/:orgName/invite',
    anyOf(checkUserAuthentication, checkServiceAuthentication),
    existingOrganization,
    anyOf(hasOrgRole('admin'), hasSystemRole(SystemRole.SUPERADMIN), isService),
    organizationController.getOrganizationInviteToken,
);
organizationRoutes.post(
    '/invites/:token',
    existingOrganizationByInviteToken,
    maxMembers,
    organizationController.registerInOrganizationWithInviteToken,
);
organizationRoutes.get('/invites/:token', organizationController.validateInviteToken);
