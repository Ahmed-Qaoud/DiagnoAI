/**
 * Mock system administration data inspired by LAB2 requirements.
 * Maps Linux admin tasks (Users, Groups, Permissions) to DiagnoAI's security audit context.
 */

export const mockSystemAccounts = [
    {
        username: "islam",
        fullname: "Islam Askar",
        role: "Physician",
        status: "Active",
        groups: ["pgroup", "staff"],
        passwordExpiry: "30 Days",
        lastLogin: "2025-02-28 01:20 PM"
    },
    {
        username: "baduser",
        fullname: "Bad User",
        role: "Patient",
        status: "Locked",
        groups: ["badgroup"],
        passwordExpiry: "Expired",
        lastLogin: "2025-02-25 09:15 AM"
    }
];

export const mockGroups = [
    { groupName: "pgroup", groupId: 30000, description: "Professional Physician Group" },
    { groupName: "staff", groupId: 1000, description: "Hospital Technical Staff" }
];

export const mockAuditLogs = [
    {
        id: 1,
        time: "2025-02-28 02:30 AM",
        action: "USER_CREATED",
        target: "islam",
        details: "New account created for Islam Askar (Physician).",
        status: "Success",
        performer: "sysadmin"
    },
    {
        id: 2,
        time: "2025-02-28 02:32 AM",
        action: "USER_CREATED",
        target: "baduser",
        details: "New account created for Bad User (Patient).",
        status: "Success",
        performer: "sysadmin"
    },
    {
        id: 3,
        time: "2025-02-28 02:35 AM",
        action: "GROUP_CREATED",
        target: "pgroup",
        details: "Secondary group 'pgroup' created with GID 30000.",
        status: "Success",
        performer: "sysadmin"
    },
    {
        id: 4,
        time: "2025-02-28 02:40 AM",
        action: "USER_MODIFIED",
        target: "islam",
        details: "Added to 'pgroup' supplementary group.",
        status: "Success",
        performer: "sysadmin"
    },
    {
        id: 5,
        time: "2025-02-28 02:45 AM",
        action: "PWD_CHANGED",
        target: "islam",
        details: "Password modified to standard policy.",
        status: "Success",
        performer: "sysadmin"
    },
    {
        id: 6,
        time: "2025-02-28 02:46 AM",
        action: "PWD_EXPIRY_SET",
        target: "islam",
        details: "Password expiry set to 30 days.",
        status: "Success",
        performer: "sysadmin"
    },
    {
        id: 7,
        time: "2025-02-28 02:50 AM",
        action: "ACCOUNT_LOCKED",
        target: "baduser",
        details: "Administrative lock applied to prevent login.",
        status: "Success",
        performer: "sysadmin"
    },
    {
        id: 8,
        time: "2025-02-28 02:55 AM",
        action: "DIR_CREATED",
        target: "~/myteam",
        details: "Directory created with Read-Only (400) permissions for owner.",
        status: "Success",
        performer: "islam"
    },
    {
        id: 9,
        time: "2025-02-28 03:00 AM",
        action: "PERM_CHANGED",
        target: "oldpasswd",
        details: "Permissions updated (Owner: RW, Group: WX, Others: X).",
        status: "Success",
        performer: "sysadmin"
    },
    {
        id: 10,
        time: "2025-02-28 03:05 AM",
        action: "UMASK_MODIFIED",
        target: "system",
        details: "Default permissions (umask) changed to 'no permissions for everyone'.",
        status: "Success",
        performer: "sysadmin"
    }
];
