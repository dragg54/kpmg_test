
CREATE DATABASE IF NOT EXISTS kpmg_assessment;

USE kpmg_assessment;

CREATE TABLE IF NOT EXISTS Users (
    UserID INT PRIMARY KEY AUTO_INCREMENT,
    FullName VARCHAR(200) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    PasswordHash VARCHAR(256) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Tasks (
    TaskID INT PRIMARY KEY AUTO_INCREMENT,
    Title VARCHAR(200) NOT NULL,
    Description VARCHAR(500),
    Status VARCHAR(20) NOT NULL DEFAULT 'pending',
    Priority VARCHAR(20) NOT NULL DEFAULT 'medium',
    EstimatedHours TINYINT UNSIGNED NOT NULL DEFAULT 1,
    AssignedTo INT,
    CreatedBy INT,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_tsk_usr_ass
        FOREIGN KEY (AssignedTo) REFERENCES Users(UserID),

    CONSTRAINT fk_tsk_usr_crt
        FOREIGN KEY (CreatedBy) REFERENCES Users(UserID)
);

CREATE TABLE IF NOT EXISTS TaskAudit (
    AuditID INT PRIMARY KEY AUTO_INCREMENT,
    TaskID INT NOT NULL,
    ChangedBy INT NOT NULL,
    OldStatus VARCHAR(20),
    NewStatus VARCHAR(20),
    ChangedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_tsk_audit
        FOREIGN KEY (TaskID) REFERENCES Tasks(TaskID),

    CONSTRAINT fk_audt_usr
        FOREIGN KEY (ChangedBy) REFERENCES Users(UserID)
);

CREATE INDEX idx_usr_tx
ON Tasks(AssignedTo, Status);

CREATE INDEX idx_task_status
ON Tasks(Status);

INSERT INTO Users (FullName, Email, PasswordHash)
VALUES
('John Doe', 'john@example.com', 'sample_hash'),
('Jane Smith', 'jane@example.com', 'sample_hash')
ON DUPLICATE KEY UPDATE Email = VALUES(Email);

INSERT INTO Tasks (Title, Description, Status, Priority, EstimatedHours, AssignedTo, CreatedBy)
SELECT v.Title, v.Description, v.Status, v.Priority,
       v.EstimatedHours, u.UserID, creator.UserID
FROM (
    SELECT 'Fix login bug' AS Title, 'Investigate login' AS Description,
           'completed' AS Status, 'high' AS Priority, 3 AS EstimatedHours,
           'john@example.com' AS AssignedEmail,
           'john@example.com' AS CreatorEmail
    UNION ALL
    SELECT 'Build dashboard', 'Create UI', 'pending', 'medium', 5,
           'jane@example.com', 'john@example.com'
    UNION ALL
    SELECT 'Update API', 'Improve endpoint', 'completed', 'high', 2,
           'john@example.com', 'jane@example.com'
    UNION ALL
    SELECT 'Write tests', 'Cover validation', 'pending', 'low', 4,
           'jane@example.com', 'john@example.com'
    UNION ALL
    SELECT 'Review documentation', 'Update README', 'pending', 'medium', 2,
           'john@example.com', 'john@example.com'
) AS v
JOIN Users u ON u.Email = v.AssignedEmail
JOIN Users creator ON creator.Email = v.CreatorEmail
WHERE NOT EXISTS (
    SELECT 1 FROM Tasks t WHERE t.Title = v.Title
);


SELECT
    u.UserID,
    u.FullName,
    u.Email,
    COUNT(t.TaskID) AS AssignedTaskCount
FROM Users u
LEFT JOIN Tasks t
    ON u.UserID = t.AssignedTo
GROUP BY
    u.UserID,
    u.FullName,
    u.Email
ORDER BY AssignedTaskCount DESC;

SELECT
    u.UserID,
    u.FullName,
    COUNT(t.TaskID) AS PendingTaskCount
FROM Users u
INNER JOIN Tasks t
    ON u.UserID = t.AssignedTo
WHERE t.Status = 'pending'
GROUP BY
    u.UserID,
    u.FullName
HAVING COUNT(t.TaskID) > 5
ORDER BY PendingTaskCount DESC;