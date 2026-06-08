# Stage 1

## Problem

Users receive many notifications and miss important ones.

## Solution

Create a Priority Inbox that always displays the top 10 unread notifications.

Priority is determined by:

1. Weight
2. Recency

## Priority Score

Priority Score = Weight + Recency

Higher score means higher priority.

## Approach

1. Read notifications.
2. Calculate priority score.
3. Sort in descending order.
4. Return top 10 notifications.

## Efficient Scaling

To maintain top 10 notifications efficiently when new notifications arrive:

- Use a Min Heap of size 10.
- Compare incoming notifications with the lowest priority notification.
- Replace when necessary.

Time Complexity:

O(log 10)

## Output

Top 10 priority notifications are displayed to the user.