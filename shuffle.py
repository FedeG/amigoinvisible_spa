#!/usr/bin/env python3
"""Re-shuffle the Secret Santa within each group in assignments.json.

Reads src/data/assignments.json, shuffles a valid Secret Santa cycle inside
every group listed under "participants", and writes the resulting flat
"assignments" (giver -> receiver) back into the same file.

Run from the project root:  python3 shuffle.py
"""
import json
import random
import sys
from pathlib import Path

DATA_PATH = Path(__file__).resolve().parent / "src" / "data" / "assignments.json"


def load_data():
    with open(DATA_PATH, encoding="utf-8") as f:
        return json.load(f)


def save_data(data):
    with open(DATA_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")


def shuffle_group(members):
    """Return a {giver: receiver} map forming a single cycle over `members`."""
    n = len(members)
    if n == 0:
        return {}
    if n == 1:
        raise ValueError(f"grupo de un solo integrante: {members[0]}")
    order = members[:]
    random.shuffle(order)
    if n == 2:
        # Only option for a pair: they gift each other.
        return {order[0]: order[1], order[1]: order[0]}
    return {order[i]: order[(i + 1) % n] for i in range(n)}


def main():
    data = load_data()
    participants = data.get("participants")

    if not isinstance(participants, dict) or not participants:
        print(
            "Error: 'participants' debe ser un objeto {grupo: [integrantes]} no vacío.",
            file=sys.stderr,
        )
        sys.exit(1)

    # Validate groups: unique names across all groups, no duplicates within a group.
    group_of = {}
    errors = []
    for group, members in participants.items():
        if not isinstance(members, list):
            errors.append(f"el grupo '{group}' no es una lista")
            continue
        if len(set(members)) != len(members):
            errors.append(f"el grupo '{group}' tiene nombres duplicados")
        for name in members:
            if name in group_of:
                errors.append(
                    f"'{name}' aparece en más de un grupo ('{group_of[name]}' y '{group}')"
                )
            group_of[name] = group

    if errors:
        print("Error en 'participants':", file=sys.stderr)
        for e in errors:
            print(f"  - {e}", file=sys.stderr)
        sys.exit(1)

    assignments = {}
    for group, members in participants.items():
        if not isinstance(members, list):
            continue
        assignments.update(shuffle_group(members))

    data["assignments"] = assignments
    save_data(data)

    total = len(assignments)
    print(f"✅ Sorteo listo: {total} participantes en {len(participants)} grupos.")
    for group, members in participants.items():
        print(f"  - {group}: {len(members)} integrantes")


if __name__ == "__main__":
    main()
