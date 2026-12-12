import { beforeEach, vi } from "vitest"
import { LettaMemoryClient } from "@"

export const mockAgentCreate = vi.fn()
export const mockPassageCreate = vi.fn()
export const mockPassageList = vi.fn()
export const mockPassageDelete = vi.fn()
export const mockPassageSearch = vi.fn()
export const mockBlockList = vi.fn()
const mockFolderCreate = vi.fn()
export const mockFileUpload = vi.fn()

vi.mock("@letta-ai/letta-client", () => ({
  default: vi.fn().mockImplementation(function () {
    return {
      agents: {
        create: mockAgentCreate,
        passages: {
          create: mockPassageCreate,
          list: mockPassageList,
          delete: mockPassageDelete,
          search: mockPassageSearch,
        },
        blocks: {
          list: mockBlockList,
        },
      },
      folders: {
        create: mockFolderCreate,
        files: {
          upload: mockFileUpload,
        },
      },
    }
  }),
}))

export function mockPassage(id: string, text: string, tags?: string[]) {
  return { id, text, tags: tags ?? [], created_at: "2026-10-08T16:00:00.000Z" }
}

export function mockBlock(id: string, label: string, value: string) {
  return { id, label, value, limit: 1000 }
}

export function makeClient() {
  return new LettaMemoryClient({
    baseUrl: "http://letta.local:8283",
    apiKey: "sk-test",
  })
}

beforeEach(() => {
  vi.clearAllMocks()
  mockAgentCreate.mockResolvedValue({ id: "agent_1", name: "default" })
  mockFolderCreate.mockResolvedValue({ id: "folder_1", name: "memsdk-uploads" })
  mockPassageDelete.mockResolvedValue(undefined)
})
