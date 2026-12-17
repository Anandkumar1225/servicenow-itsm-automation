# ITSM Process Automation (ServiceNow)

A personal project built on a ServiceNow Personal Developer Instance.

## What it does
- **Incident routing:** assignment rules send Network and Software incidents to their support groups, with Service Desk as the default.
- **Technician auto-assignment:** a Script Include and before Business Rule assign the active group member with the fewest active incidents.
- **Priority and form rules:** High impact with Medium urgency is set to Critical, and a UI Policy makes Description mandatory for Critical incidents.
- **Problem and Knowledge:** a VPN problem, linked to its incident through Origin task, with root cause, workaround, fix notes and a published Known Error article.
- **Change:** a Normal change taken through the standard group and CAB approvals to Scheduled.
- **Service Catalog:** a Software Request item with a Flow Designer approval and fulfilment task.
- **SLA escalation:** a 10-minute test SLA for Critical incidents, with a warning email generated at 50%.
- **Dashboard:** open incidents by priority, group and technician, plus SLA status.

## Design notes
- The auto-assignment script runs only when a group is set and no technician is assigned.
- If members are tied, the first one returned is chosen. If the group has no active members, the incident stays unassigned.

## Limitations
- The workload count is queried once per group member, which suits small groups.
- The SLA has no schedule (24/7), and its short duration is for testing.
- Emails were generated on the instance; delivery to a real inbox was not tested.

## Setup not captured in the update set
- Test users, groups, group roles and group membership
- The priority lookup change (Impact 1, Urgency 2 = Priority 1)
