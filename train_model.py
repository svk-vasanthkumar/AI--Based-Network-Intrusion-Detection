import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset
data = pd.read_csv("dataset/Friday-DDOS.csv")

# Remove spaces in column names
data.columns = data.columns.str.strip()

# Drop unwanted columns
data = data.drop(columns=[
    'Flow ID',
    'Source IP',
    'Destination IP',
    'Timestamp'
], errors='ignore')

# Select ONLY required features 🔥
features = [
    'Flow Duration',
    'Total Fwd Packets',
    'Packet Length Mean'
]

X = data[features]

# Encode label
data['Label'] = data['Label'].map({'BENIGN': 0, 'DDoS': 1})
y = data['Label']

# Handle bad values
X.replace([np.inf, -np.inf], np.nan, inplace=True)
X.dropna(inplace=True)
y = y.loc[X.index]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Save model
joblib.dump(model, "backend/nids_model.pkl")

print("✅ Model trained with 3 features & saved")
