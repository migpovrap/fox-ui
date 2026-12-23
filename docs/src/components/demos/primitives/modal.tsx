"use client";

import React, { useState } from "react";
import { Alert, Button, Field, Input, Modal, MultiSelect, Stack, Text } from "@migpovrap/fox-ui";
import { DemoStack } from "@/components/demos/DemoSection";
import type { PlaygroundEntry } from "@/components/demos/types";

function ModalDemo() {
  const [openBasic, setOpenBasic] = useState(false);
  const [openMandateModal, setOpenMandateModal] = useState(false);
  const [openCreateUserModal, setOpenCreateUserModal] = useState(false);

  const [users, setUsers] = useState<string[]>([
    "John Doe (@johndoe)",
    "Jane Doe (@janedoe)",
    "John Smith (@jsmith)",
  ]);
  const [selectedUser, setSelectedUser] = useState<string>("John Doe (@johndoe)");
  const [selectedDept, setSelectedDept] = useState<string>("Engineering");
  const [selectedRole, setSelectedRole] = useState<string>("Lead");
  const [newName, setNewName] = useState("");
  const [newHandle, setNewHandle] = useState("");

  const handleCloseCreateUserModal = () => {
    setNewName("");
    setNewHandle("");
    setOpenCreateUserModal(false);
  };

  const handleCreateUser = () => {
    if (!newName.trim() || !newHandle.trim()) {
      Alert.error("Please fill in name and handle to create a user.", { closeLabel: "Close" });
      return;
    }
    const label = `${newName.trim()} (${newHandle.trim()})`;
    setUsers((prev) => [...prev, label]);
    setSelectedUser(label);
    Alert.success(`User ${label} created successfully!`, { closeLabel: "Close" });
    setNewName("");
    setNewHandle("");
    setOpenCreateUserModal(false);
  };

  return (
    <DemoStack>
      <Stack direction="row" gap="md" justify="center" wrap>
        <Button variant="solid" color="primary" onClick={() => setOpenMandateModal(true)}>
          Open Modal
        </Button>
        <Button variant="outline" onClick={() => setOpenBasic(true)}>
          Open Basic Modal
        </Button>
      </Stack>

      <Modal
        open={openMandateModal}
        onClose={() => setOpenMandateModal(false)}
        closeLabel="Close"
        size="lg">
        <Modal.Header
          title="Assign Role"
          subtitle="Assign a role and team to a member"
          closeLabel="Close"
          onClose={() => setOpenMandateModal(false)}
        />
        <Modal.Body>
          <Stack gap="lg">
            <Field label="Member">
              <MultiSelect
                items={users}
                selectedItem={selectedUser}
                onSelect={(user) => setSelectedUser(user as string)}
                multiSelect={false}
                placeholder="Select or create a member..."
                createLabel="Create new user"
                labels={{
                  placeholder: "Select or create a member...",
                  searchPlaceholder: "Search members...",
                  clearSearch: "Clear",
                  closeLabel: "Close",
                  toggleOptions: "Toggle options",
                  mobileDrawerTitle: "Member",
                  empty: "No members found",
                }}
                onItemCreate={(query) => {
                  setNewHandle(query);
                  setOpenCreateUserModal(true);
                }}
              />
            </Field>

            <Field label="Team">
              <MultiSelect
                items={["Engineering", "Design", "Operations", "Product"]}
                selectedItem={selectedDept}
                onSelect={(dept) => setSelectedDept(dept as string)}
                multiSelect={false}
                labels={{
                  placeholder: "Select team",
                  searchPlaceholder: "Search teams...",
                  clearSearch: "Clear",
                  closeLabel: "Close",
                  toggleOptions: "Toggle options",
                  mobileDrawerTitle: "Team",
                  empty: "No teams found",
                }}
              />
            </Field>

            <Field label="Role">
              <MultiSelect
                items={["Lead", "Member", "Coordinator", "Admin"]}
                selectedItem={selectedRole}
                onSelect={(role) => setSelectedRole(role as string)}
                multiSelect={false}
                labels={{
                  placeholder: "Select role",
                  searchPlaceholder: "Search roles...",
                  clearSearch: "Clear",
                  closeLabel: "Close",
                  toggleOptions: "Toggle options",
                  mobileDrawerTitle: "Role",
                  empty: "No roles found",
                }}
              />
            </Field>

            <Stack direction="row" gap="sm" wrap>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  Alert.info("Alert rendered cleanly above the open modal!", {
                    closeLabel: "Close",
                  })
                }>
                Test Modal Alert
              </Button>
              <Button size="sm" variant="outline" onClick={() => setOpenCreateUserModal(true)}>
                Open Sub-Modal
              </Button>
            </Stack>
          </Stack>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="ghost" onClick={() => setOpenMandateModal(false)}>
            Cancel
          </Button>
          <Button
            variant="solid"
            color="primary"
            onClick={() => {
              setOpenMandateModal(false);
              Alert.success(`Assigned ${selectedRole} in ${selectedDept} to ${selectedUser}`, {
                closeLabel: "Close",
              });
            }}>
            Save Assignment
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        open={openCreateUserModal}
        onClose={handleCloseCreateUserModal}
        closeLabel="Close"
        title="Create New Member"
        size="sm">
        <Modal.Body>
          <Stack gap="md">
            <Input
              label="Full Name"
              placeholder="e.g. John Doe"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
            />
            <Input
              label="Handle"
              placeholder="e.g. @jdoe"
              value={newHandle}
              onChange={(event) => setNewHandle(event.target.value)}
            />
          </Stack>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="ghost" onClick={handleCloseCreateUserModal}>
            Cancel
          </Button>
          <Button variant="solid" color="primary" onClick={handleCreateUser}>
            Create User
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        open={openBasic}
        onClose={() => setOpenBasic(false)}
        closeLabel="Close"
        title="Compound Modal"
        subtitle="Supports mobile swipe-to-dismiss sheets and desktop centered dialogs."
        size="md">
        <Modal.Body>
          <Text style={{ margin: 0 }}>
            Built on the native HTML &lt;dialog&gt; element with top-layer focus trapping, escape
            dismissal, and smooth CSS transitions.
          </Text>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline" onClick={() => setOpenBasic(false)}>
            Close
          </Button>
          <Button variant="solid" color="primary" onClick={() => setOpenBasic(false)}>
            Confirm
          </Button>
        </Modal.Footer>
      </Modal>
    </DemoStack>
  );
}

export const demo: PlaygroundEntry = {
  id: "modal",
  title: "Modal",
  controls: [],
  render: () => <ModalDemo />,
  formatCode: () =>
    `import { Modal, Button } from "@migpovrap/fox-ui";\n\n<Modal open={open} onClose={onClose} closeLabel="Close">\n  <Modal.Header title="Basic Modal" closeLabel="Close" onClose={onClose} />\n  <Modal.Body>...</Modal.Body>\n</Modal>`,
};
