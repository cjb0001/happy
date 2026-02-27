import type { PermissionMode } from '@/api/types';

/**
 * Resolve effective permission mode for a new user message.
 *
 * When a CLI permission override is active, incoming `default` should not
 * clear that override because web/mobile "CLI Settings" sends `default`.
 */
export function resolvePermissionModeForMessage(opts: {
    currentPermissionMode?: PermissionMode;
    incomingPermissionMode?: PermissionMode;
    cliPermissionMode?: PermissionMode;
}): PermissionMode | undefined {
    const { currentPermissionMode, incomingPermissionMode, cliPermissionMode } = opts;

    if (!incomingPermissionMode) {
        return currentPermissionMode;
    }

    if (incomingPermissionMode === 'default' && cliPermissionMode) {
        return currentPermissionMode ?? cliPermissionMode;
    }

    return incomingPermissionMode;
}

/**
 * Resolve effective model for a new user message.
 *
 * When a CLI model override is active, incoming `null` model should not
 * clear that override because web/mobile "CLI Settings" sends `null`.
 */
export function resolveModelForMessage(opts: {
    currentModel?: string;
    incomingModel?: string | null;
    hasIncomingModelField: boolean;
    cliModel?: string;
}): string | undefined {
    const { currentModel, incomingModel, hasIncomingModelField, cliModel } = opts;

    if (!hasIncomingModelField) {
        return currentModel;
    }

    const normalizedIncoming = incomingModel || undefined;
    if (!normalizedIncoming && cliModel) {
        return currentModel ?? cliModel;
    }

    return normalizedIncoming;
}
