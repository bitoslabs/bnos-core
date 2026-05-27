export type StaffSyncAccess = {
  companyId?: string;
  branchIds?: string[];
  role?: string;
  status?: string;
};

export const COMPANY_WIDE_ROLES = new Set(["owner", "admin"]);

export const normalizeBranchIds = (branchIds?: string[]) => [
  ...new Set(
    (branchIds || []).map((branchId) => branchId.trim()).filter(Boolean),
  ),
];

export const buildBranchAccessByCompany = (
  staffRecords: StaffSyncAccess[],
  companyWideCompanyIds: string[] = [],
) => {
  const accessByCompany = new Map<string, string[] | null>();

  for (const companyId of companyWideCompanyIds.filter(Boolean)) {
    accessByCompany.set(companyId, null);
  }

  for (const staff of staffRecords) {
    if (!staff.companyId) continue;
    if (staff.status && staff.status !== "active") continue;
    if (accessByCompany.get(staff.companyId) === null) continue;

    const branchIds = normalizeBranchIds(staff.branchIds);
    if (COMPANY_WIDE_ROLES.has(staff.role || "") || branchIds.length === 0) {
      accessByCompany.set(staff.companyId, null);
      continue;
    }

    accessByCompany.set(staff.companyId, [
      ...new Set([
        ...(accessByCompany.get(staff.companyId) || []),
        ...branchIds,
      ]),
    ]);
  }

  return accessByCompany;
};
