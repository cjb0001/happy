import { describe, expect, it } from 'vitest';
import { resolveModelForMessage, resolvePermissionModeForMessage } from '../messageOverrides';

describe('resolvePermissionModeForMessage', () => {
    it('keeps CLI override when incoming mode is default', () => {
        const mode = resolvePermissionModeForMessage({
            currentPermissionMode: 'yolo',
            incomingPermissionMode: 'default',
            cliPermissionMode: 'yolo',
        });

        expect(mode).toBe('yolo');
    });

    it('applies explicit non-default incoming mode', () => {
        const mode = resolvePermissionModeForMessage({
            currentPermissionMode: 'yolo',
            incomingPermissionMode: 'safe-yolo',
            cliPermissionMode: 'yolo',
        });

        expect(mode).toBe('safe-yolo');
    });
});

describe('resolveModelForMessage', () => {
    it('keeps CLI model override when incoming model is null', () => {
        const model = resolveModelForMessage({
            currentModel: 'gpt-5-codex-medium',
            incomingModel: null,
            hasIncomingModelField: true,
            cliModel: 'gpt-5-codex-medium',
        });

        expect(model).toBe('gpt-5-codex-medium');
    });

    it('applies incoming model when explicitly provided', () => {
        const model = resolveModelForMessage({
            currentModel: 'gpt-5-codex-medium',
            incomingModel: 'gpt-5-codex-low',
            hasIncomingModelField: true,
            cliModel: 'gpt-5-codex-medium',
        });

        expect(model).toBe('gpt-5-codex-low');
    });
});
