import {
  AppShell,
  Group,
  Stack,
  Tooltip,
  ActionIcon,
  Title,
  SimpleGrid,
  Card,
  Text,
  Button,
  rem,
  Badge,
  ThemeIcon,
  useMantineColorScheme,
  Divider,
  Paper,
  ActionIconGroup,
  useMantineTheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Dropzone, IMAGE_MIME_TYPE } from "@mantine/dropzone";
import {
  IconHome,
  IconGauge,
  IconDeviceDesktopAnalytics,
  IconSettings,
  IconLogout,
  IconUser,
  IconCoin,
  IconArrowUpRight,
  IconArrowDownRight,
  IconUpload,
  IconPhoto,
  IconX,
  IconMailPause,
  IconPointer,
  IconTooltip,
  IconAbacus,
  IconPlus,
} from "@tabler/icons-react";
import { useState } from "react";

function NavbarLink({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof IconHome;
  label: string;
  active?: boolean;
  onClick?(): void;
}) {
  const { colorScheme } = useMantineColorScheme();

  return (
    <Tooltip label={label} position="right" transitionProps={{ duration: 0 }}>
      <ActionIcon
        onClick={onClick}
        size="xl"
        variant={active ? "filled" : "subtle"}
        color={colorScheme === "dark" ? "hsl(225,50%,90%)" : "hsl(225,50%,20%)"}
      >
        <Icon
          color={
            !active
              ? "var(--mantine-color-text-secondary)"
              : colorScheme === "dark"
              ? "black"
              : "white"
          }
          style={{ width: rem(24), height: rem(24) }}
          stroke={1.5}
        />
      </ActionIcon>
    </Tooltip>
  );
}

const mockdata = [
  { icon: IconHome, label: "Home" },
  { icon: IconGauge, label: "Dashboard" },
  { icon: IconDeviceDesktopAnalytics, label: "Analytics" },
  { icon: IconUser, label: "Account" },
  { icon: IconSettings, label: "Settings" },
];

export default function App() {
  const [opened] = useDisclosure();
  const [active, setActive] = useState(1);
  const { toggleColorScheme, colorScheme } = useMantineColorScheme();

  const links = mockdata.map((link, index) => (
    <NavbarLink
      {...link}
      key={link.label}
      active={index === active}
      onClick={() => setActive(index)}
    />
  ));

  return (
    <AppShell
      navbar={{ width: 80, breakpoint: "sm", collapsed: { mobile: !opened } }}
    >
      <AppShell.Navbar bg="background" p="md">
        <Stack justify="center" gap="md" flex={1}>
          {links}
        </Stack>
        <Stack justify="center" gap="md">
          <NavbarLink
            onClick={toggleColorScheme}
            icon={IconLogout}
            label="Logout"
          />
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main bg="background-dark">
        <Stack gap="lg">
          <Group justify="space-between">
            <Title order={3}>Dashboard Overview</Title>
            <Button
              color={
                colorScheme === "dark" ? "hsl(225,50%,90%)" : "hsl(225,50%,20%)"
              }
              c={colorScheme === "dark" ? "black" : "white"}
              variant="filled"
              leftSection={<IconCoin size={16} />}
            >
              New Transaction
            </Button>
          </Group>

          <SimpleGrid cols={{ base: 1, sm: 3 }}>
            <Card shadow="sm" padding="lg" withBorder>
              <Group justify="space-between" mb="xs">
                <Text fw={500}>Revenue</Text>
                <Badge
                  variant="light"
                  color="green.9"
                  leftSection={<IconArrowUpRight size={12} />}
                >
                  +12%
                </Badge>
              </Group>
              <Text size="xl" fw={700}>
                $12,345.00
              </Text>
              <Text size="sm" c="dimmed">
                Compared to last month
              </Text>
            </Card>

            <Card shadow="sm" padding="lg" withBorder>
              <Group justify="space-between" mb="xs">
                <Text fw={500}>New Users</Text>
                <Badge variant="light" color="cyan.9">
                  +54
                </Badge>
              </Group>
              <Text size="xl" fw={700}>
                1,234
              </Text>
              <Text size="sm" c="dimmed">
                Active this week
              </Text>
            </Card>

            <Card shadow="sm" padding="lg" withBorder>
              <Group justify="space-between" mb="xs">
                <Text fw={500}>Bounce Rate</Text>
                <Badge
                  variant="light"
                  color="red.9"
                  leftSection={<IconArrowDownRight size={12} />}
                >
                  -5%
                </Badge>
              </Group>
              <Text size="xl" fw={700}>
                45%
              </Text>
              <Text size="sm" c="dimmed">
                Average rate
              </Text>
            </Card>
          </SimpleGrid>

          <SimpleGrid cols={{ base: 1, md: 2 }}>
            <Card shadow="sm" padding="lg" withBorder>
              <Title order={4} mb="md">
                Recent Actions
              </Title>
              <Stack>
                <Group justify="space-between">
                  <Group>
                    <ThemeIcon color="blue" variant="default" size={"xl"}>
                      <IconUser size={16} />
                    </ThemeIcon>
                    <Text size="sm">User registration</Text>
                  </Group>
                  <Text size="xs" c="dimmed">
                    2 mins ago
                  </Text>
                </Group>
                <Group justify="space-between">
                  <Group>
                    <ThemeIcon color="orange" variant="default" size={"xl"}>
                      <IconCoin size={16} />
                    </ThemeIcon>
                    <Text size="sm">Payment processed</Text>
                  </Group>
                  <Text size="xs" c="dimmed">
                    1 hour ago
                  </Text>
                </Group>
              </Stack>
              <Button variant="default" fullWidth mt="md">
                View All History
              </Button>
            </Card>

            <Card shadow="sm" padding="lg" withBorder>
              <Title order={4} mb="md">
                Quick Access
              </Title>
              <SimpleGrid cols={2}>
                <ActionIconGroup>
                  <ActionIcon size={"xl"}>
                    <IconMailPause size={15} />
                  </ActionIcon>

                  <ActionIcon size={"xl"}>
                    <IconPointer size={15} />
                  </ActionIcon>

                  <ActionIcon
                    color={
                      colorScheme === "dark"
                        ? "hsl(225,50%,90%)"
                        : "hsl(225,50%,20%)"
                    }
                    c={colorScheme === "dark" ? "black" : "white"}
                    variant="filled"
                    size={"xl"}
                  >
                    <IconTooltip size={15} />
                  </ActionIcon>
                </ActionIconGroup>
                <ActionIconGroup>
                  <ActionIcon size={"xl"}>
                    <IconCoin size={15} />
                  </ActionIcon>

                  <ActionIcon size={"xl"}>
                    <IconAbacus size={15} />
                  </ActionIcon>

                  <ActionIcon size={"xl"}>
                    <IconMailPause size={15} />
                  </ActionIcon>
                </ActionIconGroup>
                <Button variant="default" size="sm" h={50}>
                  Reports
                </Button>
                <Button size="sm" h={50}>
                  Users
                </Button>
                <Button
                  leftSection={<IconSettings size={15} />}
                  variant="default"
                  size="sm"
                >
                  Settings
                </Button>
                <Button
                  variant="filled"
                  color={
                    colorScheme === "dark"
                      ? "hsl(225,50%,90%)"
                      : "hsl(225,50%,20%)"
                  }
                  c={colorScheme === "dark" ? "black" : "white"}
                  size="sm"
                  leftSection={<IconPlus size={15} />}
                >
                  New
                </Button>
              </SimpleGrid>
            </Card>
          </SimpleGrid>

          <Divider variant="dashed" label={"Graphics"} />

          <SimpleGrid cols={{ base: 1, md: 2 }}>
            <Paper>
              <Dropzone
                onDrop={() => {}}
                onReject={() => {}}
                maxSize={3 * 1024 ** 2}
                accept={IMAGE_MIME_TYPE}
                bg="background"
              >
                <Group
                  justify="center"
                  gap="xl"
                  mih={120}
                  style={{ pointerEvents: "none" }}
                >
                  <Dropzone.Accept>
                    <IconUpload
                      style={{
                        width: rem(52),
                        height: rem(52),
                        color: "var(--mantine-color-blue-6)",
                      }}
                      stroke={1.5}
                    />
                  </Dropzone.Accept>
                  <Dropzone.Reject>
                    <IconX
                      style={{
                        width: rem(52),
                        height: rem(52),
                        color: "var(--mantine-color-red-6)",
                      }}
                      stroke={1.5}
                    />
                  </Dropzone.Reject>
                  <Dropzone.Idle>
                    <IconPhoto
                      style={{
                        width: rem(52),
                        height: rem(52),
                        color: "var(--mantine-color-dimmed)",
                      }}
                      stroke={1.5}
                    />
                  </Dropzone.Idle>

                  <div>
                    <Text size="xl" inline>
                      Drag images here
                    </Text>
                    <Text size="sm" c="dimmed" inline mt={7}>
                      Attach as many files as you like
                    </Text>
                  </div>
                </Group>
              </Dropzone>
            </Paper>

            <Paper>
              <Dropzone
                onDrop={() => {}}
                onReject={() => {}}
                maxSize={3 * 1024 ** 2}
                accept={IMAGE_MIME_TYPE}
                bg="background"
              >
                <Group
                  justify="center"
                  gap="xl"
                  mih={120}
                  style={{ pointerEvents: "none" }}
                >
                  <Dropzone.Accept>
                    <IconUpload
                      style={{
                        width: rem(52),
                        height: rem(52),
                        color: "var(--mantine-color-blue-6)",
                      }}
                      stroke={1.5}
                    />
                  </Dropzone.Accept>
                  <Dropzone.Reject>
                    <IconX
                      style={{
                        width: rem(52),
                        height: rem(52),
                        color: "var(--mantine-color-red-6)",
                      }}
                      stroke={1.5}
                    />
                  </Dropzone.Reject>
                  <Dropzone.Idle>
                    <IconPhoto
                      style={{
                        width: rem(52),
                        height: rem(52),
                        color: "var(--mantine-color-dimmed)",
                      }}
                      stroke={1.5}
                    />
                  </Dropzone.Idle>

                  <div>
                    <Text size="xl" inline>
                      Drag images here
                    </Text>
                    <Text size="sm" c="dimmed" inline mt={7}>
                      Attach as many files as you like
                    </Text>
                  </div>
                </Group>
              </Dropzone>
            </Paper>
          </SimpleGrid>
        </Stack>
      </AppShell.Main>
    </AppShell>
  );
}
