export interface NavItem {
    label: string;
    path: string;
    icon: React.ElementType;
}

// Standard 2H Task Schema
export interface Task {
    id: string;
    title: string;
    status: 'open' | 'in_progress' | 'done';
    priority: 'low' | 'medium' | 'high';
    dueDate: Date | any; // 'any' allows for Firestore Timestamp handling
    createdAt: Date | any;
}

export interface UserProfile {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
}
