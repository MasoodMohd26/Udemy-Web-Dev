import pandas as pd
from sklearn.model_selection import train_test_split

# Load CSV
df = pd.read_csv("prediction (2).csv")

# Extract the deepest level of hierarchy from predictions
df["label"] = df["predictions"].apply(lambda x: x.strip().split(">>")[-1].strip())

# Stratified sampling: select 50 rows total
_, sample_df = train_test_split(
    df,
    train_size=50,
    stratify=df["label"],
    random_state=42
)

# Save to new CSV
sample_df.to_csv("sampled_stratified_50.csv", index=False)

print("Stratified 50 rows saved to sampled_stratified_50.csv")
